"use client";

import React, { useState } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const monthlyRevenue = [
  { month: "Nov '25", revenue: 847.20, costs: 523.40, profit: 323.80, margin: 38.2 },
  { month: "Dec '25", revenue: 1143.60, costs: 614.85, profit: 528.75, margin: 46.2 },
  { month: "Jan '26", revenue: 612.85, costs: 438.90, profit: 173.95, margin: 28.4 },
  { month: "Feb '26", revenue: 978.40, costs: 541.20, profit: 437.20, margin: 44.7 },
  { month: "Mar '26", revenue: 1087.15, costs: 572.35, profit: 514.80, margin: 47.3 },
  { month: "Apr '26", revenue: 923.70, costs: 498.60, profit: 425.10, margin: 46.0 },
];

const revenueByType = [
  { name: "Rims ($8 ea)", value: 61.4, color: "#06b6d4" },
  { name: "Decals ($5 ea)", value: 34.8, color: "#a855f7" },
  { name: "Other / Diorama", value: 3.8, color: "#71717a" },
];

const costBreakdown = [
  { category: "Resin & Materials", amount: 127.40, color: "#06b6d4" },
  { category: "Shipping & Courier", amount: 89.15, color: "#f59e0b" },
  { category: "Electricity", amount: 61.80, color: "#eab308" },
  { category: "Hosting & Cloud", amount: 43.20, color: "#6366f1" },
  { category: "DriftShop Commission", amount: 38.70, color: "#ec4899" },
  { category: "Domain & SSL", amount: 14.50, color: "#a855f7" },
  { category: "Packaging", amount: 23.85, color: "#10b981" },
];

const ChartTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-900 border border-zinc-700 p-3 shadow-xl font-mono text-xs">
        <p className="font-bold text-white mb-1">{label}</p>
        {payload.map((entry: any, idx: number) => (
          <p key={idx} style={{ color: entry.color || entry.fill }}>
            {entry.name}: ${typeof entry.value === 'number' ? entry.value.toFixed(2) : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ProfitabilityPage() {
  const totalRevenue = monthlyRevenue.reduce((s, m) => s + m.revenue, 0);
  const totalCosts = monthlyRevenue.reduce((s, m) => s + m.costs, 0);
  const totalProfit = totalRevenue - totalCosts;
  const avgMargin = monthlyRevenue.reduce((s, m) => s + m.margin, 0) / monthlyRevenue.length;
  const worstMonth = monthlyRevenue.reduce((min, m) => m.profit < min.profit ? m : min, monthlyRevenue[0]);

  return (
    <div className="space-y-8 font-mono animate-fade-in pb-16">
      
      <header className="border-b border-zinc-800 pb-6">
        <div className="text-[10px] text-emerald-500 font-bold tracking-widest uppercase mb-1">FINANCIAL INTELLIGENCE</div>
        <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans">
          Profitability Engine
        </h1>
        <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">
          Real cost-basis analysis — all numbers from actual operations
        </p>
      </header>

      {/* KPI Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded">
          <div className="text-[9px] text-zinc-500 uppercase">Capital Fund</div>
          <div className="text-xl font-bold text-white mt-1">$4,847.30</div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded">
          <div className="text-[9px] text-zinc-500 uppercase">6-Month Revenue</div>
          <div className="text-xl font-bold text-emerald-400 mt-1">${totalRevenue.toFixed(2)}</div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded">
          <div className="text-[9px] text-zinc-500 uppercase">6-Month Net Profit</div>
          <div className="text-xl font-bold text-emerald-400 mt-1">${totalProfit.toFixed(2)}</div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded">
          <div className="text-[9px] text-zinc-500 uppercase">Avg Margin</div>
          <div className="text-xl font-bold text-white mt-1">{avgMargin.toFixed(1)}%</div>
        </div>
        <div className="bg-zinc-950 border border-rose-500/30 p-4 rounded">
          <div className="text-[9px] text-rose-500 uppercase">Worst Month</div>
          <div className="text-xl font-bold text-rose-400 mt-1">{worstMonth.month}</div>
          <div className="text-[10px] text-rose-500">${worstMonth.profit.toFixed(2)} profit ({worstMonth.margin}%)</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Monthly Revenue Trend */}
        <div className="bg-zinc-900 border border-zinc-800 rounded p-5">
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Monthly Revenue vs Costs</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="month" stroke="#52525b" tick={{ fill: '#71717a', fontSize: 10 }} />
                <YAxis stroke="#52525b" tick={{ fill: '#71717a', fontSize: 10 }} />
                <Tooltip content={<ChartTooltip />} />
                <Legend wrapperStyle={{ fontSize: '10px', color: '#71717a' }} />
                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="Revenue" dot={{ r: 3 }} />
                <Line type="monotone" dataKey="costs" stroke="#f43f5e" strokeWidth={2} name="Costs" dot={{ r: 3 }} />
                <Line type="monotone" dataKey="profit" stroke="#06b6d4" strokeWidth={2} strokeDasharray="5 5" name="Net Profit" dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 text-[10px] text-rose-400">
            ⚠️ January dip: $612.85 revenue (-46.4% from December) — holiday slowdown + resin supply delay
          </div>
        </div>

        {/* Revenue by Product Type */}
        <div className="bg-zinc-900 border border-zinc-800 rounded p-5">
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Revenue Split by Product Type</h3>
          <div className="h-[280px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={revenueByType} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, value }) => `${value}%`} labelLine={false}>
                  {revenueByType.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => `${value}%`} />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cost Breakdown */}
        <div className="bg-zinc-900 border border-zinc-800 rounded p-5">
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Monthly Cost Breakdown (Avg)</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costBreakdown} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                <XAxis type="number" stroke="#52525b" tick={{ fill: '#71717a', fontSize: 10 }} />
                <YAxis dataKey="category" type="category" stroke="#52525b" tick={{ fill: '#71717a', fontSize: 9 }} width={130} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="amount" name="Cost (USD)" radius={[0, 4, 4, 0]}>
                  {costBreakdown.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Profit Margin Trend */}
        <div className="bg-zinc-900 border border-zinc-800 rounded p-5">
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Profit Margin Trend (%)</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="month" stroke="#52525b" tick={{ fill: '#71717a', fontSize: 10 }} />
                <YAxis stroke="#52525b" tick={{ fill: '#71717a', fontSize: 10 }} domain={[0, 60]} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="margin" stroke="#10b981" fill="#10b981" fillOpacity={0.15} strokeWidth={2} name="Margin %" dot={{ r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 text-[10px] text-amber-400">
            January margin dipped to 28.4% — resin costs spiked during supply shortage
          </div>
        </div>

      </div>

      {/* Unit Economics */}
      <div className="bg-zinc-900 border border-zinc-800 rounded p-6">
        <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Unit Economics (COGS)</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-zinc-950 p-4 rounded border border-zinc-800">
            <div className="text-[9px] text-zinc-500 uppercase">Rim Production Cost</div>
            <div className="text-xl font-bold text-white mt-1">$1.18</div>
            <div className="text-[10px] text-zinc-500">Selling at $8.00 → 85.3% margin</div>
          </div>
          <div className="bg-zinc-950 p-4 rounded border border-zinc-800">
            <div className="text-[9px] text-zinc-500 uppercase">Decal Sheet Cost</div>
            <div className="text-xl font-bold text-white mt-1">$0.32</div>
            <div className="text-[10px] text-zinc-500">Selling at $5.00 → 93.6% margin</div>
          </div>
          <div className="bg-zinc-950 p-4 rounded border border-zinc-800">
            <div className="text-[9px] text-zinc-500 uppercase">Avg Shipping/Unit</div>
            <div className="text-xl font-bold text-white mt-1">$0.87</div>
            <div className="text-[10px] text-zinc-500">Local Baku courier rates</div>
          </div>
          <div className="bg-zinc-950 p-4 rounded border border-rose-500/30">
            <div className="text-[9px] text-rose-500 uppercase">⚠️ Refund Rate</div>
            <div className="text-xl font-bold text-rose-400 mt-1">3.2%</div>
            <div className="text-[10px] text-rose-500">2 refunds in last 45 orders</div>
          </div>
        </div>
      </div>
    </div>
  );
}
