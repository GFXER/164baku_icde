"use client";

import React, { useState } from 'react';

export default function HealthIndicators() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="flex flex-col space-y-4 h-[500px] overflow-y-auto pr-2 relative">
      {/* ⓘ Header */}
      <div className="flex justify-between items-center px-1">
        <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">System Health</span>
        <button onClick={() => setShowInfo(!showInfo)} className="w-4 h-4 rounded-full bg-zinc-800 border border-zinc-700 text-[9px] text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors flex items-center justify-center" title="What do these metrics mean?">ⓘ</button>
      </div>
      {showInfo && (
        <div className="bg-zinc-900 border border-zinc-700 rounded p-3 text-[11px] text-zinc-300 font-sans leading-relaxed animate-fade-in">
          <p className="font-bold text-white text-xs mb-1">ⓘ Health Indicators</p>
          <p>These metrics track system-level health: how fast inventory is depleting, whether demand is rising or falling, and how much production capacity is being used. Red = needs action.</p>
          <button onClick={() => setShowInfo(false)} className="text-zinc-500 text-[10px] mt-1 hover:text-white">Dismiss</button>
        </div>
      )}

      <div className="bg-zinc-950 border border-zinc-800 p-4">
        <div className="text-zinc-500 text-[10px] tracking-widest uppercase mb-2 flex justify-between">
          <span>Stock Pressure Index</span>
          <span className="text-rose-500">CRITICAL</span>
        </div>
        <div className="text-2xl font-mono text-white mb-2">89.4 <span className="text-sm text-zinc-500">/ 100</span></div>
        <div className="w-full bg-zinc-900 h-1"><div className="bg-rose-500 h-1" style={{ width: '89.4%' }}></div></div>
        <div className="mt-2 text-[10px] text-rose-400">⚠️ BBS RS Mesh stock at 13 units — reorder urgently</div>
      </div>

      <div className="bg-zinc-950 border border-zinc-800 p-4">
        <div className="text-zinc-500 text-[10px] tracking-widest uppercase mb-2 flex justify-between">
          <span>Demand Momentum</span>
          <span className="text-amber-500">SLOWING</span>
        </div>
        <div className="text-2xl font-mono text-white mb-2">+3.8<span className="text-sm text-zinc-500">% / day</span></div>
        <div className="w-full bg-zinc-900 h-1"><div className="bg-amber-500 h-1" style={{ width: '38%' }}></div></div>
        <div className="mt-2 text-[10px] text-amber-400">⚠️ Down from +14.2%/day last week. Seasonal dip likely.</div>
      </div>

      <div className="bg-zinc-950 border border-zinc-800 p-4">
        <div className="text-zinc-500 text-[10px] tracking-widest uppercase mb-2 flex justify-between">
          <span>Customer Acquisition</span>
          <span className="text-rose-500">DECLINING</span>
        </div>
        <div className="text-2xl font-mono text-white mb-2">1.2 <span className="text-sm text-zinc-500">/ week</span></div>
        <div className="w-full bg-zinc-900 h-1"><div className="bg-rose-500 h-1" style={{ width: '24%' }}></div></div>
        <div className="mt-2 text-[10px] text-rose-400">🔴 Was 3.4/week last month. Marketing attention needed.</div>
      </div>

      <div className="bg-zinc-950 border border-zinc-800 p-4">
        <div className="text-zinc-500 text-[10px] tracking-widest uppercase mb-2 flex justify-between">
          <span>Production Load</span>
          <span className="text-emerald-500">HEALTHY</span>
        </div>
        <div className="text-2xl font-mono text-white mb-2">67.3 <span className="text-sm text-zinc-500">% cap</span></div>
        <div className="w-full bg-zinc-900 h-1"><div className="bg-emerald-500 h-1" style={{ width: '67.3%' }}></div></div>
        <div className="mt-2 text-[10px] text-zinc-400">✅ Print queue balanced. 2 active, 1 queued.</div>
      </div>
    </div>
  );
}
