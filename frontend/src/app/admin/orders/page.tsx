"use client";

import React, { useState } from "react";
import { usePersistedState } from "@/hooks/usePersistedState";

type OrderStatus = "PENDING" | "VERIFIED" | "SHIPPED" | "COMPLETED" | "REFUNDED" | "CANCELLED";

interface Order {
  orderId: string;
  userName: string;
  region: string;
  hub: string;
  rimsCount: number;
  decalsCount: number;
  totalUsd: number;
  date: string;
  status: OrderStatus;
  note?: string;
}

const defaultOrders: Order[] = [
  // Pending verification (new from website)
  { orderId: "ORD-B31", userName: "Tural Mustafayev", region: "Baku", hub: "Binagadi", rimsCount: 2, decalsCount: 3, totalUsd: 31.00, date: "2026-05-14 01:12", status: "PENDING" },
  { orderId: "ORD-B32", userName: "Kənan Cəfərov", region: "Baku", hub: "Nasimi", rimsCount: 1, decalsCount: 4, totalUsd: 28.00, date: "2026-05-14 00:48", status: "PENDING" },
  { orderId: "ORD-S06", userName: "Murad Xudayev", region: "Sumgayit", hub: "Center", rimsCount: 3, decalsCount: 1, totalUsd: 29.00, date: "2026-05-13 23:55", status: "PENDING" },
  { orderId: "ORD-TR8", userName: "Burak Demir", region: "Turkey", hub: "Istanbul Besiktas", rimsCount: 2, decalsCount: 5, totalUsd: 41.00, date: "2026-05-13 22:30", status: "PENDING" },
  
  // Verified, ready to ship
  { orderId: "ORD-B28", userName: "Səbinə Həsənova", region: "Baku", hub: "Narimanov", rimsCount: 1, decalsCount: 2, totalUsd: 18.00, date: "2026-05-13 20:30", status: "VERIFIED" },
  { orderId: "ORD-B27", userName: "Anar Məmmədov", region: "Baku", hub: "Nasimi", rimsCount: 2, decalsCount: 3, totalUsd: 31.00, date: "2026-05-13 19:15", status: "VERIFIED" },
  { orderId: "ORD-GE3", userName: "Zurab Maisuradze", region: "Georgia", hub: "Kutaisi", rimsCount: 1, decalsCount: 6, totalUsd: 38.00, date: "2026-05-13 18:40", status: "VERIFIED" },
  
  // Shipped
  { orderId: "ORD-B25", userName: "Zaur İsmayılov", region: "Baku", hub: "Khatai", rimsCount: 2, decalsCount: 1, totalUsd: 21.00, date: "2026-05-13 16:10", status: "SHIPPED" },
  { orderId: "ORD-B23", userName: "Nərmin Səfərova", region: "Baku", hub: "Yasamal", rimsCount: 1, decalsCount: 3, totalUsd: 23.00, date: "2026-05-13 14:05", status: "SHIPPED" },
  { orderId: "ORD-TR6", userName: "Aylin Çelik", region: "Turkey", hub: "Izmir Bornova", rimsCount: 1, decalsCount: 2, totalUsd: 18.00, date: "2026-05-13 12:45", status: "SHIPPED" },
  
  // Completed
  { orderId: "ORD-B20", userName: "Kamran Zeynallı", region: "Baku", hub: "Yasamal", rimsCount: 2, decalsCount: 2, totalUsd: 26.00, date: "2026-05-12 19:30", status: "COMPLETED" },
  { orderId: "ORD-B18", userName: "Sevinc Əliyeva", region: "Baku", hub: "Khatai", rimsCount: 1, decalsCount: 4, totalUsd: 28.00, date: "2026-05-12 15:10", status: "COMPLETED" },
  { orderId: "ORD-B15", userName: "Günay İbrahimova", region: "Baku", hub: "Sabail", rimsCount: 3, decalsCount: 1, totalUsd: 29.00, date: "2026-05-11 22:00", status: "COMPLETED" },
  { orderId: "ORD-GE1", userName: "Giorgi Kakhidze", region: "Georgia", hub: "Tbilisi", rimsCount: 2, decalsCount: 2, totalUsd: 26.00, date: "2026-05-11 14:45", status: "COMPLETED" },
  { orderId: "ORD-B12", userName: "Orxan Quliyev", region: "Baku", hub: "Nasimi", rimsCount: 1, decalsCount: 5, totalUsd: 33.00, date: "2026-05-10 21:30", status: "COMPLETED" },
  
  // Refunded / Cancelled
  { orderId: "ORD-B22", userName: "İlham Əhmədov", region: "Baku", hub: "Sabail", rimsCount: 2, decalsCount: 1, totalUsd: 21.00, date: "2026-05-12 10:00", status: "REFUNDED", note: "Wrong rim model shipped — customer received AMG-5 instead of TE37-C" },
  { orderId: "ORD-R03", userName: "Cəmilə Məmmədova", region: "Regional AZ", hub: "Shaki", rimsCount: 4, decalsCount: 2, totalUsd: 42.00, date: "2026-05-11 08:20", status: "CANCELLED", note: "Customer cancelled before shipment — changed mind on color" },
];

const statusConfig: Record<OrderStatus, { label: string; bg: string; text: string; border: string }> = {
  PENDING: { label: "⏳ Pending Verification", bg: "bg-amber-950", text: "text-amber-400", border: "border-amber-500/30" },
  VERIFIED: { label: "✅ Verified — Ready to Ship", bg: "bg-emerald-950", text: "text-emerald-400", border: "border-emerald-500/30" },
  SHIPPED: { label: "🚚 Shipped", bg: "bg-cyan-950", text: "text-cyan-400", border: "border-cyan-500/30" },
  COMPLETED: { label: "✔ Completed", bg: "bg-zinc-900", text: "text-zinc-400", border: "border-zinc-700" },
  REFUNDED: { label: "↩ Refunded", bg: "bg-rose-950", text: "text-rose-400", border: "border-rose-500/30" },
  CANCELLED: { label: "✗ Cancelled", bg: "bg-zinc-900", text: "text-zinc-500", border: "border-zinc-700" },
};

const tabs: { key: OrderStatus | "ALL"; label: string; icon: string }[] = [
  { key: "ALL", label: "All Orders", icon: "📋" },
  { key: "PENDING", label: "Pending", icon: "🔔" },
  { key: "VERIFIED", label: "Ready to Ship", icon: "📦" },
  { key: "SHIPPED", label: "Shipped", icon: "🚚" },
  { key: "COMPLETED", label: "Completed", icon: "✅" },
  { key: "REFUNDED", label: "Refunded/Cancelled", icon: "↩" },
];

export default function OrdersPage() {
  const [orders, setOrders] = usePersistedState<Order[]>("164b_orders", defaultOrders);
  const [activeTab, setActiveTab] = useState<OrderStatus | "ALL">("PENDING");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Manual order creation
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newCustomer, setNewCustomer] = useState("");
  const [newRegion, setNewRegion] = useState("Baku");
  const [newHub, setNewHub] = useState("");
  const [newRims, setNewRims] = useState(0);
  const [newDecals, setNewDecals] = useState(0);
  const [newDiorama, setNewDiorama] = useState(0);
  const [customerList, setCustomerList] = useState<{name: string; region: string; city: string}[]>([]);

  // Load customers from persisted state for dropdown
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem("164b_customers");
      if (raw) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const parsed = JSON.parse(raw).map((c: any) => ({ name: c.name, region: c.region, city: c.city }));
        setCustomerList(parsed);
      }
    } catch { /* silent */ }
  }, []);

  const updateStatus = (orderId: string, newStatus: OrderStatus, note?: string) => {
    setOrders((prev: Order[]) =>
      prev.map((o) => o.orderId === orderId ? { ...o, status: newStatus, note: note || o.note } : o)
    );
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomer.trim() || (newRims + newDecals + newDiorama) === 0) return;
    const total = newRims * 8 + newDecals * 5 + newDiorama * 12;
    const order: Order = {
      orderId: `ORD-M${Date.now().toString(36).slice(-4).toUpperCase()}`,
      userName: newCustomer,
      region: newRegion,
      hub: newHub || newRegion,
      rimsCount: newRims,
      decalsCount: newDecals,
      totalUsd: total,
      date: new Date().toISOString().replace("T", " ").substring(0, 16),
      status: "VERIFIED",
      note: `Manual order by admin${newDiorama > 0 ? ` + ${newDiorama}x Diorama` : ""}`,
    };
    setOrders((prev: Order[]) => [order, ...prev]);
    setNewCustomer(""); setNewHub(""); setNewRims(0); setNewDecals(0); setNewDiorama(0);
    setShowCreateForm(false);
  };

  const filtered = orders.filter((o) => {
    const matchTab = activeTab === "ALL" || (activeTab === "REFUNDED" ? (o.status === "REFUNDED" || o.status === "CANCELLED") : o.status === activeTab);
    const matchSearch = o.userName.toLowerCase().includes(searchQuery.toLowerCase()) || o.orderId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTab && matchSearch;
  });

  const countByStatus = (s: OrderStatus | "ALL") => {
    if (s === "ALL") return orders.length;
    if (s === "REFUNDED") return orders.filter(o => o.status === "REFUNDED" || o.status === "CANCELLED").length;
    return orders.filter(o => o.status === s).length;
  };

  const totalRevenue = orders.filter(o => o.status !== "REFUNDED" && o.status !== "CANCELLED").reduce((s, o) => s + o.totalUsd, 0);

  return (
    <div className="space-y-6 font-mono animate-fade-in pb-16">
      
      <header className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <div className="text-[10px] text-orange-500 font-bold tracking-widest uppercase mb-1">
            ORDER MANAGEMENT HUB
          </div>
          <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans">
            Customer Orders
          </h1>
          <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">
            Verify, ship, and track orders — create manual orders for known customers
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button onClick={() => setShowCreateForm(!showCreateForm)}
            className={`px-4 py-2 font-bold text-xs uppercase tracking-wider rounded transition-colors ${showCreateForm ? "bg-zinc-800 text-white" : "bg-orange-600 hover:bg-orange-500 text-black"}`}>
            {showCreateForm ? "✕ Cancel" : "➕ Create Order"}
          </button>
          <div className="bg-zinc-950 p-3 rounded border border-zinc-800 text-right">
            <span className="text-[9px] text-zinc-500 block uppercase font-bold">Net Revenue</span>
            <span className="text-xl font-black text-orange-400 font-mono">${totalRevenue.toFixed(2)}</span>
          </div>
        </div>
      </header>

      {/* Manual Order Creation Form */}
      {showCreateForm && (
        <form onSubmit={handleCreateOrder} className="bg-zinc-900 border border-orange-500/30 p-6 rounded space-y-4 animate-fade-in">
          <div className="text-xs font-bold text-orange-400 uppercase tracking-widest border-b border-zinc-800 pb-2">
            ➕ Create Manual Order for Known Customer
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Customer</label>
              <select value={newCustomer} onChange={e => { 
                setNewCustomer(e.target.value);
                const c = customerList.find(cu => cu.name === e.target.value);
                if (c) { setNewRegion(c.region); setNewHub(c.city); }
              }}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 text-xs text-white focus:border-orange-500 focus:outline-none font-sans">
                <option value="">Select customer...</option>
                {customerList.map((c, i) => <option key={i} value={c.name}>{c.name} ({c.region} — {c.city})</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Region</label>
              <input type="text" value={newRegion} onChange={e => setNewRegion(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 text-xs text-white focus:border-orange-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Hub/City</label>
              <input type="text" value={newHub} onChange={e => setNewHub(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 text-xs text-white focus:border-orange-500 focus:outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Rims ($8 ea)</label>
              <input type="number" min={0} value={newRims} onChange={e => setNewRims(parseInt(e.target.value) || 0)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 text-xs text-white focus:border-orange-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Decals ($5 ea)</label>
              <input type="number" min={0} value={newDecals} onChange={e => setNewDecals(parseInt(e.target.value) || 0)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 text-xs text-white focus:border-orange-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">3D Figures ($12 ea)</label>
              <input type="number" min={0} value={newDiorama} onChange={e => setNewDiorama(parseInt(e.target.value) || 0)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 text-xs text-white focus:border-orange-500 focus:outline-none" />
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
            <span className="text-lg font-extrabold text-white font-mono">
              Total: ${(newRims * 8 + newDecals * 5 + newDiorama * 12).toFixed(2)}
            </span>
            <button type="submit" disabled={(newRims + newDecals + newDiorama) === 0 || !newCustomer}
              className="px-6 py-2 bg-orange-600 hover:bg-orange-500 text-black font-bold text-xs uppercase tracking-wider rounded transition-colors disabled:opacity-30">
              Create Order (Auto-Verified)
            </button>
          </div>
        </form>
      )}

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-1 bg-zinc-950 p-1 rounded border border-zinc-800">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-3 py-2 text-[11px] font-bold rounded tracking-wider transition-all flex items-center space-x-1.5 ${
              activeTab === tab.key
                ? "bg-zinc-800 text-white border border-zinc-700"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
            <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-mono ${
              activeTab === tab.key ? "bg-zinc-700 text-zinc-300" : "bg-zinc-900 text-zinc-600"
            }`}>
              {countByStatus(tab.key)}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or order ID..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 text-xs text-white placeholder-zinc-600 focus:border-cyan-500 focus:outline-none font-sans"
      />

      {/* Orders List */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="p-8 text-center text-zinc-600 text-sm">No orders in this category.</div>
        )}
        {filtered.map((ord) => {
          const cfg = statusConfig[ord.status];
          return (
            <div key={ord.orderId} className={`bg-zinc-900 border rounded p-4 transition-all ${
              ord.status === "PENDING" ? "border-amber-500/30" : "border-zinc-800"
            }`}>
              <div className="flex flex-col lg:flex-row justify-between gap-4">
                
                {/* Order Info */}
                <div className="flex-1 space-y-2">
                  <div className="flex items-center space-x-3 flex-wrap gap-y-1">
                    <span className="font-extrabold text-white text-sm font-mono">{ord.orderId}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${cfg.bg} ${cfg.text} border ${cfg.border}`}>
                      {ord.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-white font-sans">{ord.userName}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">{ord.region} — {ord.hub}</span>
                  </div>

                  <div className="flex items-center space-x-4 text-xs font-mono text-zinc-400">
                    <span>🔩 <strong className="text-cyan-400">{ord.rimsCount}x</strong> Rims</span>
                    <span>🎨 <strong className="text-purple-400">{ord.decalsCount}x</strong> Decals</span>
                    <span className="text-white font-bold">${ord.totalUsd.toFixed(2)}</span>
                    <span className="text-zinc-600">{ord.date}</span>
                  </div>

                  {ord.note && (
                    <div className={`text-[11px] p-2 rounded mt-1 ${
                      ord.status === "REFUNDED" ? "bg-rose-950/30 text-rose-400 border border-rose-500/20" :
                      ord.status === "CANCELLED" ? "bg-zinc-800 text-zinc-400" : "bg-zinc-800 text-zinc-400"
                    }`}>
                      📝 {ord.note}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2 flex-shrink-0">
                  {ord.status === "PENDING" && (
                    <>
                      <button
                        onClick={() => updateStatus(ord.orderId, "VERIFIED")}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-black font-bold text-xs uppercase tracking-wider rounded transition-colors"
                      >
                        ✓ Verify
                      </button>
                      <button
                        onClick={() => updateStatus(ord.orderId, "CANCELLED", "Rejected by admin")}
                        className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white font-bold text-xs uppercase tracking-wider rounded transition-colors border border-zinc-700"
                      >
                        ✗ Reject
                      </button>
                    </>
                  )}
                  {ord.status === "VERIFIED" && (
                    <button
                      onClick={() => updateStatus(ord.orderId, "SHIPPED")}
                      className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-black font-bold text-xs uppercase tracking-wider rounded transition-colors"
                    >
                      🚚 Mark Shipped
                    </button>
                  )}
                  {ord.status === "SHIPPED" && (
                    <button
                      onClick={() => updateStatus(ord.orderId, "COMPLETED")}
                      className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white font-bold text-xs uppercase tracking-wider rounded transition-colors"
                    >
                      ✔ Mark Delivered
                    </button>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
