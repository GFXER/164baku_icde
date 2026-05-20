import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Academic Pillar: True Cost & Profit Intelligence
router.get('/drop-profitability/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const retailPrice = product.basePrice;
    const cogs = product.cogs || 14.20; // fallback mock if unset
    
    // Calculate Margin
    const grossProfitPerUnit = retailPrice - cogs;
    const netMarginPercent = (grossProfitPerUnit / retailPrice) * 100;
    
    // Break-even based on a mock fixed cost for the drop campaign (e.g., $500 marketing + tooling)
    const fixedCampaignCost = 500.0;
    const breakEvenUnits = Math.ceil(fixedCampaignCost / grossProfitPerUnit);

    res.json({
      productId,
      name: product.name,
      financials: {
        retailPrice,
        cogs,
        grossProfitPerUnit,
        netMarginPercent: Number(netMarginPercent.toFixed(2)),
        breakEvenUnits
      }
    });

  } catch (error) {
    res.status(500).json({ error: 'Failed to calculate profitability' });
  }
});

export default router;
