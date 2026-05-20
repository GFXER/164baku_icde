"use client";

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts';

const generateMockData = () => {
  const data = [];
  let indexValue = 62; // Start in the "caution" zone — not always perfect
  for (let i = 0; i < 60; i++) {
    const bias = i > 40 ? 0.15 : -0.1; // Recent uptrend after a slump
    indexValue = Math.max(35, Math.min(85, indexValue + (Math.random() - 0.45 + bias) * 2.5));
    data.push({
      time: new Date(Date.now() - (60 - i) * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      index: Number(indexValue.toFixed(2)),
      forecast: null,
      event: i === 18 ? 'Refund' : i === 35 ? 'StockAlert' : null
    });
  }
  let forecastValue = indexValue;
  for (let i = 0; i < 20; i++) {
    forecastValue = forecastValue + (Math.random() - 0.35) * 2.2;
    data.push({
      time: new Date(Date.now() + i * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      index: null,
      forecast: Number(forecastValue.toFixed(2)),
      upperBound: Number((forecastValue + i * 0.4).toFixed(2)),
      lowerBound: Number((forecastValue - i * 0.4).toFixed(2)),
      event: null
    });
  }
  return data;
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-950 border border-zinc-800 p-3 shadow-xl font-mono text-xs text-zinc-300">
        <p className="font-bold text-white mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function MainChart() {
  const [data, setData] = useState<any[]>([]);
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    setData(generateMockData());
    const interval = setInterval(() => {
      setData(generateMockData());
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const latestIndex = data.filter(d => d.index !== null).pop()?.index || 0;
  const indexHealth = latestIndex >= 65 ? "HEALTHY" : latestIndex >= 50 ? "CAUTION" : "ATTENTION";
  const indexColor = latestIndex >= 65 ? "text-emerald-500" : latestIndex >= 50 ? "text-amber-500" : "text-rose-500";

  return (
    <div className="w-full h-[500px] bg-zinc-950 border border-zinc-800 p-4 relative">
      <div className="absolute top-4 left-4 z-10 flex items-center space-x-4">
        <div>
          <div className="text-zinc-500 text-xs font-mono tracking-widest uppercase flex items-center space-x-2">
            <span>164B Index (Live)</span>
            {/* ⓘ Info Button */}
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="w-4 h-4 rounded-full bg-zinc-800 border border-zinc-700 text-[9px] text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors flex items-center justify-center"
              title="What is this index?"
            >
              ⓘ
            </button>
          </div>
          <div className="text-3xl font-bold text-white font-mono tracking-tighter">
            {latestIndex.toFixed(2)} <span className={`text-sm ml-2 ${indexColor}`}>● {indexHealth}</span>
          </div>
        </div>
        <div className="h-10 w-px bg-zinc-800"></div>
        <div>
          <div className="text-zinc-500 text-xs font-mono tracking-widest uppercase">AI Confidence</div>
          <div className="text-amber-500 text-xl font-bold font-mono">58%</div>
          <div className="text-[9px] text-zinc-600">Low — limited data</div>
        </div>
      </div>

      {/* Info Tooltip Panel */}
      {showInfo && (
        <div className="absolute top-20 left-4 z-30 bg-zinc-900 border border-zinc-700 rounded p-4 shadow-2xl max-w-sm animate-fade-in">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider">ⓘ About the 164B Index</span>
            <button onClick={() => setShowInfo(false)} className="text-zinc-500 hover:text-white text-xs">✕</button>
          </div>
          <div className="text-[11px] text-zinc-300 space-y-2 leading-relaxed font-sans">
            <p>The <strong className="text-white">164B Index</strong> measures overall business health on a <strong>0-100 scale</strong>. It combines three factors:</p>
            <ul className="list-disc pl-4 space-y-1 text-zinc-400">
              <li><strong className="text-white">Sales velocity</strong> — order frequency over the last 7 days</li>
              <li><strong className="text-white">Inventory turnover</strong> — how fast products sell vs. stock levels</li>
              <li><strong className="text-white">Customer growth</strong> — new registrations and repeat purchase rate</li>
            </ul>
            <div className="pt-2 border-t border-zinc-800 space-y-1">
              <p><span className="text-emerald-400 font-bold">Above 65</span> = Healthy — business is performing well</p>
              <p><span className="text-amber-400 font-bold">50 – 65</span> = Caution — some metrics underperforming</p>
              <p><span className="text-rose-400 font-bold">Below 50</span> = Needs Attention — investigate declining areas</p>
            </div>
            <p className="text-zinc-500 text-[10px] pt-1">The dashed cyan line shows AI-predicted future trajectory. Width of the band = prediction uncertainty.</p>
          </div>
        </div>
      )}
      
      <div className="absolute top-4 right-4 z-10 flex space-x-2">
        {['1H', '1D', '1W', '1M', 'ALL'].map(t => (
          <button key={t} className="px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-500 text-xs hover:text-white hover:border-zinc-600 transition-colors">
            {t}
          </button>
        ))}
      </div>

      <ResponsiveContainer width="100%" height="100%" className="mt-12">
        <LineChart data={data} margin={{ top: 60, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis dataKey="time" stroke="#52525b" tick={{ fill: '#52525b', fontSize: 10 }} tickMargin={10} minTickGap={30} />
          <YAxis stroke="#52525b" tick={{ fill: '#52525b', fontSize: 10 }} tickMargin={10} domain={['auto', 'auto']} orientation="right" />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#52525b', strokeWidth: 1, strokeDasharray: '5 5' }} />
          <Line type="monotone" dataKey="index" stroke="#10b981" strokeWidth={2} dot={false} isAnimationActive={false} />
          <Line type="monotone" dataKey="forecast" stroke="#06b6d4" strokeWidth={2} strokeDasharray="5 5" dot={false} isAnimationActive={false} />
          <Line type="monotone" dataKey="upperBound" stroke="#06b6d4" strokeWidth={1} strokeOpacity={0.3} dot={false} isAnimationActive={false} />
          <Line type="monotone" dataKey="lowerBound" stroke="#06b6d4" strokeWidth={1} strokeOpacity={0.3} dot={false} isAnimationActive={false} />
          {data.map((entry, index) => {
            if (entry.event) return <ReferenceDot key={index} x={entry.time} y={entry.index} r={4} fill="#f43f5e" stroke="none" />;
            return null;
          })}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
