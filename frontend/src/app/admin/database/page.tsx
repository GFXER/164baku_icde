"use client";

import React, { useState, useEffect, useRef } from "react";

interface CollectionInfo {
  name: string;
  key: string;
  count: number;
  icon: string;
}

export default function DatabasePage() {
  const [collections, setCollections] = useState<CollectionInfo[]>([]);
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [viewData, setViewData] = useState<unknown[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [importLog, setImportLog] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const DB_KEYS = [
    { name: "Customers", key: "164b_customers", icon: "👤" },
    { name: "Orders", key: "164b_orders", icon: "📋" },
    { name: "Products", key: "164b_products", icon: "📦" },
    { name: "Production Queue", key: "164b_prod_queue", icon: "🖨️" },
    { name: "AI Autopilot Log", key: "164b_ai_log", icon: "🤖" },
    { name: "Campaigns", key: "164b_campaigns", icon: "📧" },
    { name: "Completed Lessons", key: "164b_completed_lessons", icon: "📖" },
  ];

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 4000); };

  const refreshCollections = () => {
    const infos: CollectionInfo[] = DB_KEYS.map(dk => {
      try {
        const data = JSON.parse(localStorage.getItem(dk.key) || "[]");
        return { ...dk, count: Array.isArray(data) ? data.length : 0 };
      } catch {
        return { ...dk, count: 0 };
      }
    });
    setCollections(infos);
  };

  useEffect(() => { refreshCollections(); }, []);

  const handleView = (key: string) => {
    setSelectedCollection(key);
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      setViewData(Array.isArray(data) ? data : []);
    } catch {
      setViewData([]);
    }
  };

  const handleExport = (key: string, name: string) => {
    try {
      const data = localStorage.getItem(key) || "[]";
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `164baku_${name.toLowerCase().replace(/\s/g, "_")}_${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`📥 Exported ${name}`);
    } catch { showToast("Export failed"); }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = evt.target?.result as string;
        let data: unknown[];

        if (file.name.endsWith(".csv")) {
          // Parse CSV
          const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
          if (lines.length < 2) { showToast("CSV has no data rows"); return; }
          const headers = lines[0].split(",").map(h => h.trim().replace(/^"|"$/g, ""));
          data = lines.slice(1).map(line => {
            const vals = line.split(",").map(v => v.trim().replace(/^"|"$/g, ""));
            const obj: Record<string, string> = {};
            headers.forEach((h, i) => { obj[h] = vals[i] || ""; });
            return obj;
          });
        } else {
          data = JSON.parse(text);
          if (!Array.isArray(data)) data = [data];
        }

        // Auto-detect which collection to merge into
        const logs: string[] = [];
        const firstItem = data[0] as Record<string, unknown>;
        let targetKey = "";

        if (firstItem && "orderId" in firstItem) {
          targetKey = "164b_orders";
          logs.push(`Detected: Orders data (${data.length} records)`);
        } else if (firstItem && ("totalOrders" in firstItem || "joinDate" in firstItem)) {
          targetKey = "164b_customers";
          logs.push(`Detected: Customer data (${data.length} records)`);
        } else if (firstItem && ("sku" in firstItem || "aiScore" in firstItem)) {
          targetKey = "164b_products";
          logs.push(`Detected: Product data (${data.length} records)`);
        } else {
          // Default: ask user or just store raw
          targetKey = "164b_imported_" + Date.now();
          logs.push(`Unknown format — stored as raw import (${data.length} records)`);
        }

        // Merge with existing
        try {
          const existing = JSON.parse(localStorage.getItem(targetKey) || "[]");
          const merged = [...existing, ...data];
          localStorage.setItem(targetKey, JSON.stringify(merged));
          logs.push(`✅ Merged ${data.length} records into ${targetKey} (total: ${merged.length})`);
        } catch {
          localStorage.setItem(targetKey, JSON.stringify(data));
          logs.push(`✅ Created new collection ${targetKey} with ${data.length} records`);
        }

        setImportLog(logs);
        refreshCollections();
        showToast(`📤 Imported ${data.length} records from ${file.name}`);
      } catch (err) {
        showToast(`Import failed: ${err}`);
      }
    };
    reader.readAsText(file);
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleClearCollection = (key: string, name: string) => {
    if (!confirm(`Clear all data from ${name}? This cannot be undone.`)) return;
    localStorage.removeItem(key);
    refreshCollections();
    if (selectedCollection === key) setViewData([]);
    showToast(`🗑️ Cleared ${name}`);
  };

  const totalRecords = collections.reduce((s, c) => s + c.count, 0);

  return (
    <div className="space-y-6 font-mono animate-fade-in pb-16">
      {toast && (
        <div className="fixed bottom-8 right-8 z-50 bg-orange-500 text-black px-4 py-3 font-bold uppercase tracking-wider text-xs shadow-2xl animate-fade-in rounded">
          {toast}
        </div>
      )}

      <header className="border-b border-zinc-800 pb-6">
        <div className="text-[10px] text-orange-500 font-bold tracking-widest uppercase mb-1">DATA MANAGEMENT ENGINE</div>
        <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans">Database & Import</h1>
        <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">Manage, import, and export your platform data — feed the AI with real data sheets</p>
      </header>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded">
          <div className="text-[9px] text-zinc-500 uppercase">Collections</div>
          <div className="text-2xl font-bold text-white mt-1">{collections.length}</div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded">
          <div className="text-[9px] text-zinc-500 uppercase">Total Records</div>
          <div className="text-2xl font-bold text-orange-400 mt-1">{totalRecords}</div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded">
          <div className="text-[9px] text-zinc-500 uppercase">AI Training Data</div>
          <div className="text-2xl font-bold text-cyan-400 mt-1">{totalRecords > 50 ? "READY" : "NEEDS MORE"}</div>
        </div>
        <div className="bg-zinc-950 border border-orange-500/30 p-4 rounded cursor-pointer hover:bg-zinc-900 transition-colors"
          onClick={() => fileRef.current?.click()}>
          <div className="text-[9px] text-orange-500 uppercase font-bold">Import Data</div>
          <div className="text-sm font-bold text-orange-400 mt-1">📤 Upload CSV / JSON</div>
          <input ref={fileRef} type="file" accept=".csv,.json" className="hidden" onChange={handleImport} />
        </div>
      </div>

      {/* Import Log */}
      {importLog.length > 0 && (
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded space-y-1">
          <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-2">Import Log</div>
          {importLog.map((log, i) => (
            <div key={i} className="text-[11px] text-emerald-400 font-mono">{log}</div>
          ))}
        </div>
      )}

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {collections.map(c => (
          <div key={c.key} className={`bg-zinc-900 border rounded p-4 transition-all cursor-pointer hover:border-orange-500/40 ${
            selectedCollection === c.key ? "border-orange-500/60" : "border-zinc-800"
          }`} onClick={() => handleView(c.key)}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="text-lg">{c.icon}</span>
                <span className="text-xs font-bold text-white uppercase tracking-wider">{c.name}</span>
              </div>
              <span className="text-lg font-bold text-orange-400 font-mono">{c.count}</span>
            </div>
            <div className="flex space-x-2 mt-2">
              <button onClick={(e) => { e.stopPropagation(); handleExport(c.key, c.name); }}
                className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-[9px] font-bold rounded uppercase">Export</button>
              <button onClick={(e) => { e.stopPropagation(); handleClearCollection(c.key, c.name); }}
                className="px-2 py-1 bg-zinc-800 hover:bg-rose-900 text-zinc-500 hover:text-rose-400 text-[9px] font-bold rounded uppercase">Clear</button>
            </div>
          </div>
        ))}
      </div>

      {/* Data Viewer */}
      {selectedCollection && (
        <div className="bg-zinc-900 border border-zinc-800 rounded overflow-hidden">
          <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">
              Data Viewer — {collections.find(c => c.key === selectedCollection)?.name} ({viewData.length} records)
            </h3>
            <button onClick={() => setSelectedCollection(null)} className="text-zinc-500 hover:text-white text-xs">✕ Close</button>
          </div>
          <div className="p-4 overflow-x-auto max-h-[500px] overflow-y-auto">
            {viewData.length > 0 ? (
              <table className="w-full text-left text-[11px] font-mono">
                <thead className="text-zinc-500 uppercase border-b border-zinc-800 sticky top-0 bg-zinc-900">
                  <tr>
                    {Object.keys(viewData[0] as object).map(k => (
                      <th key={k} className="p-2 font-normal">{k}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/40 text-zinc-300">
                  {viewData.slice(0, 100).map((row, i) => (
                    <tr key={i} className="hover:bg-zinc-800/30">
                      {Object.values(row as object).map((v, j) => (
                        <td key={j} className="p-2 max-w-[200px] truncate">{String(v)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center text-zinc-500 py-8 text-sm">No data in this collection</div>
            )}
            {viewData.length > 100 && (
              <div className="text-center text-zinc-600 text-[10px] mt-2 py-2 border-t border-zinc-800">
                Showing first 100 of {viewData.length} records
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
