"use client";

import React from 'react';
import { usePersistedState } from '@/hooks/usePersistedState';

interface BudgetItem {
  id: string;
  category: string;
  spentAzn: number;
  allocatedAzn: number;
  color: string;
  notes: string;
}

const defaultBudgetItems: BudgetItem[] = [
  {
    id: 'resin',
    category: '3D Resin & High-Precision Prints',
    spentAzn: 227.40,
    allocatedAzn: 280.00,
    color: '#06b6d4',
    notes: 'Photopolymer ABS-like liquid resin vats & SLA tanks for rims',
  },
  {
    id: 'logistics',
    category: 'Logistics & Shipments',
    spentAzn: 168.75,
    allocatedAzn: 200.00,
    color: '#f59e0b',
    notes: 'Local Baku district courier transits & international cargo fees',
  },
  {
    id: 'procurement',
    category: 'Procurement & New Orders',
    spentAzn: 143.20,
    allocatedAzn: 185.00,
    color: '#10b981',
    notes: 'Raw metal molds, master prototypes & prototype sample tooling',
  },
  {
    id: 'paints',
    category: 'Paints & Chemical Finishings',
    spentAzn: 131.65,
    allocatedAzn: 140.00,
    color: '#ec4899',
    notes: 'Polished mirror chrome solutions, base primers & micro-clear coats',
  },
  {
    id: 'electricity',
    category: 'Electricity & Power',
    spentAzn: 162.30,
    allocatedAzn: 150.00,
    color: '#eab308',
    notes: 'SLA printing UV curing suites & constant 3D printer hotbeds',
  },
  {
    id: 'hosting',
    category: 'Hosting, Servers & Cloud',
    spentAzn: 82.45,
    allocatedAzn: 95.00,
    color: '#6366f1',
    notes: 'Next.js hosting, domain SSL, and WebSocket server clusters',
  },
  {
    id: 'domain',
    category: 'Domain Registration & Maintenance',
    spentAzn: 27.80,
    allocatedAzn: 45.00,
    color: '#a855f7',
    notes: '164baku DNS routing security & annual SSL certificates',
  },
];

export default function FundsPage() {
  const [items, setItems] = usePersistedState<BudgetItem[]>('164b_funds_items', defaultBudgetItems);
  
  const totalSpent = items.reduce((sum, item) => sum + item.spentAzn, 0);
  const totalAllocated = items.reduce((sum, item) => sum + item.allocatedAzn, 0);

  const handleAddExpense = (id: string, amount: number) => {
    setItems((prev: BudgetItem[]) =>
      prev.map((i) => {
        if (i.id === id) {
          return { ...i, spentAzn: Number(Math.max(0, i.spentAzn + amount).toFixed(2)) };
        }
        return i;
      })
    );
  };

  return (
    <div className="space-y-8 font-mono animate-fade-in">
      
      {/* Header Panel */}
      <header className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <div className="text-[10px] text-emerald-500 font-bold tracking-widest uppercase mb-1 flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            <span>OPERATIONAL BUDGET ENGINE</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans">
            Funds Allocation & Burn Rate
          </h1>
          <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">
            Monthly operational cost tracking — all values persist across sessions
          </p>
        </div>
      </header>

      {/* Financial Summary Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active Capital Fund */}
        <div className="bg-zinc-950 border border-zinc-800 p-5 rounded relative overflow-hidden">
          <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Active Capital Fund</div>
          <div className="text-3xl font-extrabold text-white font-mono tracking-tight">
            $4,847.30 <span className="text-xs text-zinc-500">USD</span>
          </div>
          <div className="text-[10px] text-emerald-500 mt-2 font-bold">
            ~8,240.41 AZN Available
          </div>
        </div>

        {/* Total Lifetime Outflow */}
        <div className="bg-zinc-950 border border-zinc-800 p-5 rounded relative overflow-hidden">
          <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Total Spent Since Launch</div>
          <div className="text-3xl font-extrabold text-rose-500 font-mono tracking-tight">
            $7,123.45 <span className="text-xs text-zinc-500">USD</span>
          </div>
          <div className="text-[10px] text-zinc-600 mt-2 flex justify-between">
            <span>~12,109.87 AZN Lifetime Burn</span>
            <span className="text-rose-500 font-bold">Core Setup + Operations</span>
          </div>
          <div className="w-full bg-zinc-900 h-1 mt-1 rounded-full overflow-hidden">
            <div className="bg-rose-500 h-full w-full" />
          </div>
        </div>

        {/* Monthly Recurring Earnings */}
        <div className="bg-zinc-900 border-2 border-emerald-500/80 p-5 rounded relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 bg-emerald-500 text-black font-extrabold text-[8px] px-2 py-0.5 uppercase tracking-widest">
            ACTIVE FLOW
          </div>
          <div className="text-[10px] text-emerald-400 uppercase tracking-widest mb-1 font-bold">Monthly Recurring Earnings</div>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono tracking-tight">
            $847 — $1,143 <span className="text-xs text-emerald-600">USD</span>
          </div>
          <div className="text-[10px] text-emerald-500 mt-2 font-bold tracking-tight">
            ✔ Avg ~$964.70/mo (~1,639.99 AZN)
          </div>
        </div>

      </div>

      {/* Main Budget Items */}
      <div className="bg-zinc-900 border border-zinc-800 rounded p-6 space-y-6 shadow-md">
        
        <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
          <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest font-mono">
            Monthly Categorized Outflow
          </span>
          <span className="text-[10px] text-zinc-500">
            CURRENT MONTH BURN: {totalSpent.toFixed(2)} / {totalAllocated.toFixed(2)} AZN
          </span>
        </div>

        <div className="space-y-6">
          {items.map((item) => {
            const percentageOfBurn = totalSpent > 0 ? (item.spentAzn / totalSpent) * 100 : 0;
            const percentageOfAllocated = (item.spentAzn / item.allocatedAzn) * 100;
            const isOverBudget = percentageOfAllocated > 100;

            return (
              <div key={item.id} className={`p-4 bg-zinc-950 rounded border transition-all hover:border-zinc-700 ${isOverBudget ? 'border-rose-500/40' : 'border-zinc-800/80'}`}>
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center space-x-3">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                    <div>
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider font-sans flex items-center space-x-2">
                        <span>{item.category}</span>
                        {isOverBudget && (
                          <span className="text-[8px] bg-rose-950 text-rose-400 px-1.5 py-0.5 rounded border border-rose-500/30 font-mono">
                            OVER BUDGET
                          </span>
                        )}
                      </h3>
                      <p className="text-[10px] text-zinc-500 max-w-lg mt-0.5">
                        {item.notes}
                      </p>
                    </div>
                  </div>

                  <div className="text-right flex sm:flex-col items-baseline sm:items-end justify-between w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-900">
                    <div className={`text-xs font-bold font-mono ${isOverBudget ? 'text-rose-400' : 'text-white'}`}>
                      {item.spentAzn.toFixed(2)} AZN
                    </div>
                    <div className="text-[9px] text-zinc-500 font-mono">
                      Budget: {item.allocatedAzn.toFixed(2)} AZN
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-9">
                    <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden relative">
                      <div
                        className="absolute top-0 left-0 h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(percentageOfAllocated, 100)}%`,
                          backgroundColor: isOverBudget ? '#f43f5e' : item.color,
                        }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[9px] text-zinc-600 mt-1 font-mono">
                      <span>{percentageOfBurn.toFixed(1)}% of total burn</span>
                      <span className={isOverBudget ? 'text-rose-500 font-bold' : ''}>
                        Utilization: {percentageOfAllocated.toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-3 flex justify-end space-x-1.5">
                    <span className="text-[9px] text-zinc-600 self-center mr-1">Adjust:</span>
                    <button
                      onClick={() => handleAddExpense(item.id, 10.0)}
                      className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 rounded text-[9px] font-bold tracking-tight transition-colors"
                    >
                      +10 AZN
                    </button>
                    <button
                      onClick={() => handleAddExpense(item.id, -10.0)}
                      className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-500 hover:text-zinc-400 border border-zinc-800 rounded text-[9px] font-bold tracking-tight transition-colors"
                    >
                      -10 AZN
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        <div className="p-3 bg-zinc-950 rounded border border-zinc-800/80 text-[10px] text-zinc-400 flex flex-col sm:flex-row justify-between items-center gap-2 font-mono">
          <div>
            ⚡ ALL ADJUSTMENTS AUTO-SAVED: <span className="text-emerald-500 font-bold">PERSISTED TO LOCAL STORAGE</span>
          </div>
          <div className="text-zinc-600">
            {items.filter(i => i.spentAzn / i.allocatedAzn > 1).length > 0 
              ? `⚠️ ${items.filter(i => i.spentAzn / i.allocatedAzn > 1).length} CATEGORY OVER BUDGET`
              : 'ALL CATEGORIES WITHIN BUDGET'}
          </div>
        </div>

      </div>

    </div>
  );
}
