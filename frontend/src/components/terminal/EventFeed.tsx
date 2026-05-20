"use client";

import React, { useState } from 'react';

const EVENTS = [
  { time: '01:14', type: 'ORDER', desc: 'Order ORD-B31 placed — 2x rims, 3x decals ($31.00)', impact: '+0.08', color: 'text-emerald-500' },
  { time: '00:48', type: 'ORDER', desc: 'Order ORD-B32 placed — 1x rim, 4x decals ($28.00)', impact: '+0.06', color: 'text-emerald-500' },
  { time: '00:30', type: 'WARNING', desc: 'Decal WS-24 stock at 5 units — reorder threshold breached', impact: '0.00', color: 'text-amber-500' },
  { time: '23:55', type: 'ORDER', desc: 'Order ORD-S06 from Sumgayit — $29.00', impact: '+0.05', color: 'text-emerald-500' },
  { time: '22:40', type: 'REFUND', desc: 'Order ORD-B22 refunded — wrong rim shipped ($21.00 loss)', impact: '-0.15', color: 'text-rose-500' },
  { time: '21:00', type: 'PRINT', desc: 'Print job JOB-441 started — TE37 Concave x4', impact: '0.00', color: 'text-zinc-400' },
  { time: '20:10', type: 'AI_RISK', desc: 'Customer acquisition rate dropped to 1.2/week — needs marketing', impact: '-0.22', color: 'text-rose-500' },
  { time: '18:45', type: 'SHIPPED', desc: 'Order ORD-B25 shipped to Khatai district', impact: '0.00', color: 'text-cyan-500' },
  { time: '16:30', type: 'FAILED', desc: 'Print job JOB-439 failed — resin vat sensor error', impact: '-0.10', color: 'text-rose-500' },
];

export default function EventFeed() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="bg-zinc-950 border border-zinc-800 flex flex-col h-full">
      <div className="p-3 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
        <h3 className="text-xs font-bold tracking-widest uppercase text-white font-mono">Event Stream</h3>
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Live</span>
          <button onClick={() => setShowInfo(!showInfo)} className="w-4 h-4 rounded-full bg-zinc-800 border border-zinc-700 text-[9px] text-zinc-400 hover:text-white transition-colors flex items-center justify-center">ⓘ</button>
        </div>
      </div>
      {showInfo && (
        <div className="p-3 bg-zinc-900 border-b border-zinc-700 text-[11px] text-zinc-300 font-sans animate-fade-in">
          <p className="font-bold text-white text-xs mb-1">ⓘ Event Stream</p>
          <p>Chronological log of all order events, stock alerts, AI warnings, and system notifications. Impact score shows the effect on the 164B Index.</p>
          <button onClick={() => setShowInfo(false)} className="text-zinc-500 text-[10px] mt-1 hover:text-white">Dismiss</button>
        </div>
      )}
      <div className="flex-grow overflow-y-auto p-4 space-y-3">
        {EVENTS.map((event, i) => (
          <div key={i} className="flex items-start space-x-3 font-mono text-xs border-b border-zinc-800/50 pb-3 last:border-0">
            <div className="text-zinc-500 w-12 flex-shrink-0">{event.time}</div>
            <div className={`w-20 flex-shrink-0 tracking-widest uppercase text-[10px] ${event.color}`}>
              [{event.type}]
            </div>
            <div className={`flex-grow ${event.type === 'REFUND' || event.type === 'FAILED' || event.type === 'AI_RISK' ? 'text-zinc-400' : 'text-zinc-300'}`}>
              {event.desc}
            </div>
            <div className={`w-12 text-right font-bold ${
              event.impact.startsWith('+') ? 'text-emerald-500' : event.impact.startsWith('-') ? 'text-rose-500' : 'text-zinc-600'
            }`}>
              {event.impact}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
