"use client";

import React, { useState } from 'react';

interface DistrictHeat {
  id: string;
  name: string;
  code: string;
  heatScore: number;
  orderVolume: number;
  topAsset: string;
  growth: string;
  isDecline: boolean;
  color: string;
  coordX: number;
  coordY: number;
}

const districtsData: DistrictHeat[] = [
  { id: 'sabail', name: 'Sabail District', code: 'SBL_AZ1000', heatScore: 87, orderVolume: 23, topAsset: 'TE37 Concave (Gold)', growth: '+12.3%', isDecline: false, color: '#f43f5e', coordX: 42, coordY: 68 },
  { id: 'yasamal', name: 'Yasamal District', code: 'YSM_AZ1012', heatScore: 74, orderVolume: 17, topAsset: 'BBS RS Mesh', growth: '+8.7%', isDecline: false, color: '#fb923c', coordX: 32, coordY: 45 },
  { id: 'nasimi', name: 'Nasimi District', code: 'NSM_AZ1014', heatScore: 68, orderVolume: 11, topAsset: 'WammShop M3 GTR Livery', growth: '+4.2%', isDecline: false, color: '#f59e0b', coordX: 48, coordY: 38 },
  { id: 'khatai', name: 'Khatai District', code: 'KHT_AZ1025', heatScore: 53, orderVolume: 8, topAsset: 'Gold Drift Mesh', growth: '+1.8%', isDecline: false, color: '#10b981', coordX: 65, coordY: 52 },
  { id: 'narimanov', name: 'Narimanov District', code: 'NRM_AZ1033', heatScore: 46, orderVolume: 6, topAsset: 'Advan Tri-spoke', growth: '-3.1%', isDecline: true, color: '#06b6d4', coordX: 55, coordY: 28 },
  { id: 'nizami', name: 'Nizami District', code: 'NZM_AZ1042', heatScore: 31, orderVolume: 4, topAsset: 'Baku Street Racing Liveries', growth: '-8.7%', isDecline: true, color: '#6366f1', coordX: 72, coordY: 40 },
];

export default function HeatmapPage() {
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictHeat>(districtsData[0]);
  const [timeframe, setTimeframe] = useState<'LIVE' | '24H' | '7D' | 'ALL'>('7D');

  return (
    <div className="space-y-8 font-mono animate-fade-in">
      
      {/* Header */}
      <header className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <div className="text-[10px] text-amber-500 font-bold tracking-widest uppercase mb-1 flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 inline-block animate-ping" />
            <span>LOCAL SPATIAL DEMAND ENGINE</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans">
            Baku Regional Demand Heatmap
          </h1>
          <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">
            Order distribution across core capital districts — click nodes to inspect
          </p>
        </div>

        <div className="flex space-x-1 border border-zinc-800 rounded p-0.5 bg-zinc-950">
          {(['LIVE', '24H', '7D', 'ALL'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 text-xs rounded tracking-wider font-bold transition-all ${
                timeframe === tf
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </header>

      {/* Main Layout: Map + Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* SVG Baku Map */}
        <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded p-6 flex flex-col relative overflow-hidden min-h-[480px] shadow-xl">
          
          <div className="relative z-10 flex justify-between items-center border-b border-zinc-800/80 pb-3">
            <div className="text-xs text-zinc-400 font-bold tracking-widest uppercase">
              📍 BAKU METROPOLITAN AREA
            </div>
            <div className="text-[10px] font-mono text-zinc-500">
              TIMEFRAME: {timeframe}
            </div>
          </div>

          {/* SVG Map of Baku */}
          <div className="relative flex-grow w-full my-4 min-h-[380px]">
            <svg viewBox="0 0 600 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              {/* Caspian Sea */}
              <path 
                d="M 420 0 Q 380 80 390 160 Q 400 220 370 280 Q 350 340 380 400 L 600 400 L 600 0 Z" 
                fill="#0c4a6e" fillOpacity="0.25" stroke="#0ea5e9" strokeOpacity="0.2" strokeWidth="1"
              />
              <text x="500" y="200" fill="#0ea5e9" fillOpacity="0.15" fontSize="12" fontFamily="monospace" textAnchor="middle" transform="rotate(90,500,200)">
                CASPIAN SEA
              </text>

              {/* Absheron Peninsula outline */}
              <path 
                d="M 80 120 Q 120 80 200 70 Q 280 60 340 90 Q 380 110 390 160 Q 400 220 370 280 Q 340 310 280 320 Q 200 330 140 300 Q 90 270 70 220 Q 60 170 80 120 Z" 
                fill="none" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="4,4"
              />

              {/* District regions - simplified polygons */}
              {/* Sabail - peninsula tip */}
              <path d="M 220 240 Q 250 220 280 240 Q 300 270 270 290 Q 240 300 220 280 Z" 
                fill={selectedDistrict.id === 'sabail' ? '#f43f5e' : '#f43f5e'} fillOpacity={selectedDistrict.id === 'sabail' ? 0.3 : 0.08} 
                stroke="#f43f5e" strokeOpacity="0.3" strokeWidth="1" className="transition-all duration-300"/>
              
              {/* Yasamal - inland west */}
              <path d="M 140 150 Q 180 130 220 150 Q 230 180 210 200 Q 180 210 150 190 Z" 
                fill={selectedDistrict.id === 'yasamal' ? '#fb923c' : '#fb923c'} fillOpacity={selectedDistrict.id === 'yasamal' ? 0.3 : 0.08}
                stroke="#fb923c" strokeOpacity="0.3" strokeWidth="1" className="transition-all duration-300"/>

              {/* Nasimi - center */}
              <path d="M 240 120 Q 280 110 310 130 Q 320 160 300 180 Q 270 190 250 170 Z" 
                fill={selectedDistrict.id === 'nasimi' ? '#f59e0b' : '#f59e0b'} fillOpacity={selectedDistrict.id === 'nasimi' ? 0.3 : 0.08}
                stroke="#f59e0b" strokeOpacity="0.3" strokeWidth="1" className="transition-all duration-300"/>

              {/* Khatai - east */}
              <path d="M 340 180 Q 370 170 390 190 Q 395 220 380 240 Q 350 250 340 230 Z" 
                fill={selectedDistrict.id === 'khatai' ? '#10b981' : '#10b981'} fillOpacity={selectedDistrict.id === 'khatai' ? 0.3 : 0.08}
                stroke="#10b981" strokeOpacity="0.3" strokeWidth="1" className="transition-all duration-300"/>

              {/* Narimanov - north */}
              <path d="M 280 80 Q 320 70 350 90 Q 355 120 340 140 Q 310 150 290 130 Z" 
                fill={selectedDistrict.id === 'narimanov' ? '#06b6d4' : '#06b6d4'} fillOpacity={selectedDistrict.id === 'narimanov' ? 0.3 : 0.08}
                stroke="#06b6d4" strokeOpacity="0.3" strokeWidth="1" className="transition-all duration-300"/>

              {/* Nizami - far east */}
              <path d="M 370 130 Q 400 120 410 140 Q 405 170 385 175 Q 365 165 365 145 Z" 
                fill={selectedDistrict.id === 'nizami' ? '#6366f1' : '#6366f1'} fillOpacity={selectedDistrict.id === 'nizami' ? 0.3 : 0.08}
                stroke="#6366f1" strokeOpacity="0.3" strokeWidth="1" className="transition-all duration-300"/>

              {/* Grid overlay */}
              {Array.from({ length: 15 }).map((_, i) => (
                <line key={`vg-${i}`} x1={i * 40} y1="0" x2={i * 40} y2="400" stroke="#27272a" strokeWidth="0.5" />
              ))}
              {Array.from({ length: 10 }).map((_, i) => (
                <line key={`hg-${i}`} x1="0" y1={i * 40} x2="600" y2={i * 40} stroke="#27272a" strokeWidth="0.5" />
              ))}
            </svg>

            {/* Interactive Heat Nodes overlaying the SVG */}
            {districtsData.map((dist) => {
              const isSelected = selectedDistrict.id === dist.id;
              const nodeSize = 28 + (dist.heatScore / 100) * 36;

              return (
                <button
                  key={dist.id}
                  onClick={() => setSelectedDistrict(dist)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 focus:outline-none group/node z-20"
                  style={{ left: `${dist.coordX}%`, top: `${dist.coordY}%` }}
                >
                  <div
                    className={`absolute inset-0 rounded-full transition-transform ${
                      isSelected ? 'animate-ping opacity-60 scale-150' : 'opacity-25 group-hover/node:scale-125'
                    }`}
                    style={{ backgroundColor: dist.color }}
                  />
                  <div
                    className={`rounded-full flex items-center justify-center font-bold tracking-tighter transition-all relative shadow-2xl ${
                      isSelected ? 'ring-4 ring-white z-30 scale-110' : 'border border-white/20'
                    }`}
                    style={{
                      width: `${nodeSize}px`, height: `${nodeSize}px`,
                      backgroundColor: isSelected ? dist.color : `${dist.color}dd`,
                      color: dist.heatScore > 60 ? '#000' : '#fff',
                    }}
                  >
                    <span className="text-[10px] font-mono tracking-tighter">{dist.heatScore}</span>
                  </div>
                  <div className={`mt-1.5 px-2 py-0.5 rounded text-[9px] font-bold tracking-tight text-white whitespace-nowrap transition-all ${
                    isSelected ? 'bg-zinc-100 text-black border border-white' : 'bg-zinc-900/90 border border-zinc-700/80 text-zinc-300'
                  }`}>
                    {dist.name.split(' ')[0]}
                    {dist.isDecline && <span className="text-rose-400 ml-1">↓</span>}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="relative z-10 pt-3 border-t border-zinc-800/80 flex flex-wrap justify-between items-center text-[10px] gap-2">
            <div className="flex items-center space-x-3">
              <span className="text-zinc-500 uppercase tracking-wider">Thermal Legend:</span>
              <div className="flex items-center space-x-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /><span className="text-zinc-400 text-[9px]">High (&gt;75)</span></div>
              <div className="flex items-center space-x-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /><span className="text-zinc-400 text-[9px]">Medium</span></div>
              <div className="flex items-center space-x-1"><span className="w-2.5 h-2.5 rounded-full bg-cyan-500" /><span className="text-zinc-400 text-[9px]">Low / Declining</span></div>
            </div>
            <div className="text-zinc-600">CLICK NODES TO INSPECT</div>
          </div>
        </div>

        {/* Analytics Sidebar */}
        <div className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded p-6 space-y-6 relative overflow-hidden shadow-lg">
            <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: selectedDistrict.color }} />
            
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Target Inspection</span>
                <h2 className="text-xl font-black text-white uppercase tracking-tighter mt-0.5 font-sans">
                  {selectedDistrict.name}
                </h2>
                <div className="text-xs font-mono text-zinc-400 mt-0.5">
                  GRID_ID: <span className="text-white font-bold">{selectedDistrict.code}</span>
                </div>
              </div>
              <span className={`text-xs font-bold font-mono px-2 py-1 rounded ${
                selectedDistrict.isDecline
                  ? 'bg-rose-950 text-rose-400 border border-rose-500/30'
                  : 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
              }`} style={{ borderColor: selectedDistrict.isDecline ? undefined : `${selectedDistrict.color}40` }}>
                {selectedDistrict.growth}
              </span>
            </div>

            <div className="space-y-4 pt-2 font-mono">
              <div>
                <div className="flex justify-between text-xs text-zinc-400 uppercase tracking-widest mb-1">
                  <span>Demand Heat Index</span>
                  <span className="font-bold text-white">{selectedDistrict.heatScore} / 100</span>
                </div>
                <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${selectedDistrict.heatScore}%`, backgroundColor: selectedDistrict.color }} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                  <span className="text-[9px] text-zinc-500 uppercase block">Orders This Period</span>
                  <span className="text-lg font-black text-white tracking-tight block mt-0.5 font-sans">{selectedDistrict.orderVolume}</span>
                </div>
                <div className="p-3 bg-zinc-950 rounded border border-zinc-800 overflow-hidden">
                  <span className="text-[9px] text-zinc-500 uppercase block">Top Product</span>
                  <span className="text-xs font-bold text-white tracking-tight block mt-0.5 truncate font-sans" title={selectedDistrict.topAsset}>
                    {selectedDistrict.topAsset}
                  </span>
                </div>
              </div>

              {selectedDistrict.isDecline && (
                <div className="p-3 bg-rose-950/30 border border-rose-500/20 rounded text-[11px] text-rose-400">
                  ⚠️ This district shows declining demand. Consider targeted promotion or investigate local competition.
                </div>
              )}
            </div>
          </div>

          {/* Event Stream */}
          <div className="bg-zinc-900 border border-zinc-800 rounded p-4 space-y-3">
            <h3 className="text-xs font-bold tracking-widest uppercase text-white font-mono border-b border-zinc-800 pb-2 flex items-center justify-between">
              <span>📡 District Events</span>
              <span className="text-[9px] text-zinc-500">{timeframe}</span>
            </h3>
            <div className="space-y-2 text-xs font-mono">
              <div className="p-2 bg-zinc-950 rounded border-l-2 border-rose-500 text-zinc-400">
                <span className="text-white font-bold block text-[10px]">SABAIL // 14m ago</span>
                Order #ORD-B31 — 2x TE37 Concave, 3x WammShop decals → $31.00
              </div>
              <div className="p-2 bg-zinc-950 rounded border-l-2 border-amber-500 text-zinc-400">
                <span className="text-white font-bold block text-[10px]">YASAMAL // 1h ago</span>
                Order #ORD-B28 — 1x BBS RS Mesh, 2x decals → $18.00
              </div>
              <div className="p-2 bg-zinc-950 rounded border-l-2 border-rose-400 text-zinc-400">
                <span className="text-rose-400 font-bold block text-[10px]">NIZAMI // 3h ago — ⚠️ REFUND</span>
                Order #ORD-B22 refunded — customer reported wrong rim model shipped
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
