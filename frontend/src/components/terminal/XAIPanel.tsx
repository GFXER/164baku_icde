"use client";

import React, { useState } from 'react';

export default function XAIPanel({ predictionData }: { predictionData?: any }) {
  const [showInfo, setShowInfo] = useState(false);

  const shapValues = [
    { feature: 'resin_cost_trend', impact: -18.3, positive: false },
    { feature: 'sabail_demand_steady', impact: 12.7, positive: true },
    { feature: 'decal_overstock_risk', impact: -9.4, positive: false },
    { feature: 'repeat_customer_rate', impact: 8.1, positive: true },
    { feature: 'nizami_decline', impact: -5.6, positive: false },
  ];

  return (
    <div className="bg-zinc-950 border border-zinc-800 p-4 font-mono text-xs text-zinc-300 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4 border-b border-zinc-800 pb-2">
        <h3 className="text-white font-bold tracking-widest uppercase">XAI Explanation</h3>
        <div className="flex items-center space-x-2">
          <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 rounded-sm text-[10px]">SHAP</span>
          <button onClick={() => setShowInfo(!showInfo)} className="w-4 h-4 rounded-full bg-zinc-800 border border-zinc-700 text-[9px] text-zinc-400 hover:text-white transition-colors flex items-center justify-center">ⓘ</button>
        </div>
      </div>

      {showInfo && (
        <div className="bg-zinc-900 border border-zinc-700 rounded p-3 text-[11px] text-zinc-300 font-sans leading-relaxed mb-3 animate-fade-in">
          <p className="font-bold text-white text-xs mb-1">ⓘ AI Prediction Confidence</p>
          <p>Shows how certain the AI model is about next week&apos;s demand forecast. Below 70% means high uncertainty — consider manual review before making inventory decisions.</p>
          <p className="text-zinc-500 mt-1 text-[10px]">SHAP values show which factors pushed the prediction up (green) or down (red).</p>
          <button onClick={() => setShowInfo(false)} className="text-zinc-500 text-[10px] mt-1 hover:text-white">Dismiss</button>
        </div>
      )}
      
      <div className="mb-4">
        <p className="text-zinc-500 mb-1 uppercase tracking-widest text-[10px]">Next Week Forecast</p>
        <p className="text-xl text-white font-bold tracking-tighter">Demand Stability: <span className="text-amber-400">62%</span></p>
        <p className="text-[10px] text-amber-500 mt-1">⚠️ Below 70% threshold — forecast unreliable for Sumgayit region</p>
      </div>

      <div className="space-y-4 flex-grow">
        <p className="text-zinc-500 uppercase tracking-widest text-[10px]">Factor Breakdown (Why?)</p>
        {shapValues.map((val, i) => (
          <div key={i} className="flex flex-col space-y-1">
            <div className="flex justify-between text-[10px]">
              <span className="uppercase">{val.feature.replace(/_/g, ' ')}</span>
              <span className={val.positive ? 'text-emerald-500' : 'text-rose-500'}>
                {val.positive ? '+' : ''}{val.impact}%
              </span>
            </div>
            <div className="w-full bg-zinc-900 h-1 flex">
              <div 
                className={`h-1 ${val.positive ? 'bg-emerald-500' : 'bg-rose-500'}`} 
                style={{ width: `${Math.abs(val.impact) * 2}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Risk Warnings */}
      <div className="mt-4 pt-3 border-t border-zinc-800 space-y-2">
        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">AI Risk Alerts</p>
        <div className="text-[10px] text-rose-400 bg-rose-950/30 p-2 rounded border border-rose-500/20">
          ⚠️ Resin cost trending up +11.3% MoM. Margin compression risk.
        </div>
        <div className="text-[10px] text-amber-400 bg-amber-950/30 p-2 rounded border border-amber-500/20">
          ⚠️ 3 decal SKUs unsold 14+ days. Consider price cut.
        </div>
      </div>
    </div>
  );
}
