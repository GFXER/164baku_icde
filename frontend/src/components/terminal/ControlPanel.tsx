import React from 'react';

export default function ControlPanel() {
  return (
    <div className="w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col p-4 font-mono h-full">
      <div className="text-xl font-bold tracking-tighter text-white uppercase border-b border-zinc-800 pb-4 mb-6">
        <span className="text-emerald-500">164B</span> // TERMINAL
      </div>
      
      <div className="space-y-6 flex-grow">
        <div>
          <h4 className="text-[10px] tracking-widest text-zinc-500 uppercase mb-3">View Mode</h4>
          <div className="space-y-2">
            <button className="w-full text-left px-3 py-2 bg-zinc-900 border border-zinc-800 text-emerald-500 text-xs uppercase tracking-wider">
              [LIVE] Standard Index
            </button>
            <button className="w-full text-left px-3 py-2 hover:bg-zinc-900 border border-transparent text-zinc-400 hover:text-zinc-300 text-xs uppercase tracking-wider transition-colors">
              [SIM] AI Forecast (7D)
            </button>
            <button className="w-full text-left px-3 py-2 hover:bg-zinc-900 border border-transparent text-zinc-400 hover:text-zinc-300 text-xs uppercase tracking-wider transition-colors">
              [SIM] Drop Volatility
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-[10px] tracking-widest text-zinc-500 uppercase mb-3">Region Heat Overlay</h4>
          <div className="space-y-2">
            {['Global', 'North America', 'Europe', 'Asia Pacific'].map((region, i) => (
              <label key={i} className="flex items-center space-x-2 text-xs text-zinc-400 cursor-pointer hover:text-zinc-300">
                <input type="checkbox" className="form-checkbox bg-zinc-900 border-zinc-700 text-emerald-500 rounded-sm focus:ring-0 focus:ring-offset-0" defaultChecked={i===0} />
                <span className="uppercase tracking-widest">{region}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[10px] tracking-widest text-zinc-500 uppercase mb-3">Active Data Streams</h4>
          <div className="space-y-2 text-[10px] uppercase tracking-widest text-zinc-500">
            <div className="flex justify-between items-center">
              <span>EventLog Bus</span>
              <span className="text-emerald-500">OK</span>
            </div>
            <div className="flex justify-between items-center">
              <span>AI Engine (FastAPI)</span>
              <span className="text-emerald-500">OK</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Social Sentiment (Ext)</span>
              <span className="text-rose-500">ERR</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto border-t border-zinc-800 pt-4 text-[10px] text-zinc-600 uppercase tracking-widest text-center">
        v2.0 // Thesis Build
      </div>
    </div>
  );
}
