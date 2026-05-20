from typing import List, Dict, Any

class DecalPacker:
    """
    A simple 2D Bin Packing implementation for A4 decal sheets.
    A4 dimensions: 210mm x 297mm.
    Optimizes the layout to minimize material waste.
    """
    def __init__(self, sheet_width: float = 210.0, sheet_height: float = 297.0):
        self.sheet_width = sheet_width
        self.sheet_height = sheet_height

    def pack_decals(self, decals: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Packs a list of decals (each with 'id', 'width', 'height') onto A4 sheets.
        Returns the layouts per sheet and total waste metrics.
        """
        # Sort decals by area descending (simple heuristic for better packing)
        sorted_decals = sorted(decals, key=lambda d: d['width'] * d['height'], reverse=True)
        
        sheets = []
        current_sheet = self._create_new_sheet()
        
        for decal in sorted_decals:
            placed = self._try_place(current_sheet, decal)
            if not placed:
                # If it doesn't fit, seal the current sheet and start a new one
                sheets.append(current_sheet)
                current_sheet = self._create_new_sheet()
                # Assuming the decal isn't larger than the sheet itself
                self._try_place(current_sheet, decal)

        sheets.append(current_sheet)
        
        # Calculate waste
        total_decal_area = sum(d['width'] * d['height'] for d in decals)
        total_sheet_area = len(sheets) * self.sheet_width * self.sheet_height
        waste_percentage = (1 - (total_decal_area / total_sheet_area)) * 100 if total_sheet_area > 0 else 0

        return {
            "total_sheets_used": len(sheets),
            "waste_percentage": float(round(waste_percentage, 2)),
            "layouts": sheets
        }

    def _create_new_sheet(self):
        return {
            "placements": [],
            "free_rects": [{"x": 0.0, "y": 0.0, "w": self.sheet_width, "h": self.sheet_height}]
        }

    def _try_place(self, sheet, decal):
        # Very basic guillotine split logic
        w, h = decal['width'], decal['height']
        
        for i, rect in enumerate(sheet['free_rects']):
            if rect['w'] >= w and rect['h'] >= h:
                # Place decal
                sheet['placements'].append({
                    "id": decal['id'],
                    "x": rect['x'],
                    "y": rect['y'],
                    "w": w,
                    "h": h
                })
                
                # Split the remaining free space (Vertical split strategy)
                free_rects = sheet['free_rects']
                del free_rects[i]
                
                # Right space
                if rect['w'] - w > 0:
                    free_rects.append({
                        "x": rect['x'] + w,
                        "y": rect['y'],
                        "w": rect['w'] - w,
                        "h": h
                    })
                # Bottom space
                if rect['h'] - h > 0:
                    free_rects.append({
                        "x": rect['x'],
                        "y": rect['y'] + h,
                        "w": rect['w'],
                        "h": rect['h'] - h
                    })
                    
                # Sort free rects by area to try larger spaces first
                sheet['free_rects'] = sorted(free_rects, key=lambda r: r['w'] * r['h'], reverse=True)
                return True
        return False
