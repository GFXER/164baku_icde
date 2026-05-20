"use client";

import React, { useState } from "react";
import { usePersistedState } from "@/hooks/usePersistedState";

interface Customer {
  id: string;
  name: string;
  region: string;
  city: string;
  totalOrders: number;
  totalSpent: number;
  joinDate: string;
}

const defaultCustomers: Customer[] = [
  { id: "U-01", name: "NikbiN Abbaslı", region: "Baku", city: "Sabail", totalOrders: 4, totalSpent: 97.00, joinDate: "2025-11-09" },
  { id: "U-02", name: "Rəhim Sadıqov", region: "Baku", city: "Yasamal", totalOrders: 3, totalSpent: 68.00, joinDate: "2025-11-15" },
  { id: "U-03", name: "Abbas Əmiraslanov", region: "Baku", city: "Nasimi", totalOrders: 5, totalSpent: 142.00, joinDate: "2025-11-09" },
  { id: "U-04", name: "Arturan İsmayılov", region: "Baku", city: "Narimanov", totalOrders: 2, totalSpent: 43.00, joinDate: "2025-12-01" },
  { id: "U-05", name: "Fəxri Əsədov", region: "Baku", city: "Khatai", totalOrders: 6, totalSpent: 189.00, joinDate: "2025-11-11" },
  { id: "U-06", name: "Farid Zeynalov", region: "Baku", city: "Nizami", totalOrders: 1, totalSpent: 18.00, joinDate: "2026-01-20" },
  { id: "U-07", name: "Elçin Qasımov", region: "Baku", city: "Sabail", totalOrders: 3, totalSpent: 77.00, joinDate: "2025-12-05" },
  { id: "U-08", name: "Leyla Hüseynova", region: "Baku", city: "Yasamal", totalOrders: 2, totalSpent: 36.00, joinDate: "2026-01-10" },
  { id: "U-09", name: "Samir Əliyev", region: "Baku", city: "Binagadi", totalOrders: 4, totalSpent: 118.00, joinDate: "2025-11-22" },
  { id: "U-10", name: "Aydan Rəsulova", region: "Baku", city: "Surakhani", totalOrders: 1, totalSpent: 23.00, joinDate: "2026-02-14" },
  { id: "U-11", name: "Taleh Məmmədov", region: "Baku", city: "Khatai", totalOrders: 2, totalSpent: 41.00, joinDate: "2025-12-18" },
  { id: "U-12", name: "Orxan Quliyev", region: "Baku", city: "Nasimi", totalOrders: 3, totalSpent: 89.00, joinDate: "2025-11-29" },
  { id: "U-13", name: "Nigar Məmmədova", region: "Baku", city: "Narimanov", totalOrders: 2, totalSpent: 52.00, joinDate: "2026-01-05" },
  { id: "U-14", name: "Rəşad Həsənov", region: "Baku", city: "Nizami", totalOrders: 0, totalSpent: 0, joinDate: "2026-03-01" },
  { id: "U-15", name: "Günay İbrahimova", region: "Baku", city: "Sabail", totalOrders: 3, totalSpent: 79.00, joinDate: "2025-12-10" },
  { id: "U-16", name: "Kamran Zeynallı", region: "Baku", city: "Yasamal", totalOrders: 2, totalSpent: 46.00, joinDate: "2026-01-15" },
  { id: "U-17", name: "Tural Mustafayev", region: "Baku", city: "Binagadi", totalOrders: 4, totalSpent: 107.00, joinDate: "2025-11-18" },
  { id: "U-18", name: "Sevinc Əliyeva", region: "Baku", city: "Khatai", totalOrders: 2, totalSpent: 46.00, joinDate: "2026-02-01" },
  { id: "U-19", name: "Vüsal Huseynov", region: "Baku", city: "Surakhani", totalOrders: 1, totalSpent: 29.00, joinDate: "2026-03-12" },
  { id: "U-20", name: "Kənan Cəfərov", region: "Baku", city: "Nasimi", totalOrders: 3, totalSpent: 82.00, joinDate: "2025-12-20" },
  // Sumgayit (5)
  { id: "U-21", name: "Murad Xudayev", region: "Sumgayit", city: "Center", totalOrders: 5, totalSpent: 134.00, joinDate: "2025-11-10" },
  { id: "U-22", name: "Rauf Mehdiyev", region: "Sumgayit", city: "Coastal", totalOrders: 2, totalSpent: 49.00, joinDate: "2026-01-08" },
  { id: "U-23", name: "Elnur Sadiqov", region: "Sumgayit", city: "Industrial", totalOrders: 3, totalSpent: 71.00, joinDate: "2025-12-15" },
  { id: "U-24", name: "Pərvin Məmmədov", region: "Sumgayit", city: "10th Micro", totalOrders: 1, totalSpent: 28.00, joinDate: "2026-02-20" },
  { id: "U-25", name: "Ziyafət Hüseynov", region: "Sumgayit", city: "Station", totalOrders: 2, totalSpent: 37.00, joinDate: "2026-01-25" },
  // Regional AZ (5)
  { id: "U-26", name: "Valeh Süleyman", region: "Regional AZ", city: "Ganja", totalOrders: 2, totalSpent: 44.00, joinDate: "2026-01-14" },
  { id: "U-27", name: "Aslan Qurbanov", region: "Regional AZ", city: "Lankaran", totalOrders: 1, totalSpent: 21.00, joinDate: "2026-02-10" },
  { id: "U-28", name: "Cəmilə Məmmədova", region: "Regional AZ", city: "Shaki", totalOrders: 0, totalSpent: 0, joinDate: "2026-03-20" },
  { id: "U-29", name: "Tofiq Əliyev", region: "Regional AZ", city: "Mingachevir", totalOrders: 2, totalSpent: 53.00, joinDate: "2026-01-30" },
  { id: "U-30", name: "Namiq Rüstəmov", region: "Regional AZ", city: "Shirvan", totalOrders: 1, totalSpent: 18.00, joinDate: "2026-03-05" },
  // Turkey
  { id: "U-31", name: "Uygar Tuna Oflas", region: "Turkey", city: "Istanbul", totalOrders: 2, totalSpent: 57.00, joinDate: "2026-02-01" },
  { id: "U-32", name: "Emre Can Şahin", region: "Turkey", city: "Mugla", totalOrders: 1, totalSpent: 29.00, joinDate: "2026-02-18" },
  { id: "U-33", name: "Kerem Yılmaz", region: "Turkey", city: "Ankara", totalOrders: 3, totalSpent: 84.00, joinDate: "2026-01-22" },
  { id: "U-34", name: "Zeynep Kaya", region: "Turkey", city: "Izmir", totalOrders: 1, totalSpent: 33.00, joinDate: "2026-03-10" },
  { id: "U-35", name: "Burak Demir", region: "Turkey", city: "Istanbul", totalOrders: 2, totalSpent: 62.00, joinDate: "2026-02-05" },
  // Georgia
  { id: "U-36", name: "Giorgi Kakhidze", region: "Georgia", city: "Tbilisi", totalOrders: 3, totalSpent: 78.00, joinDate: "2026-01-18" },
  { id: "U-37", name: "Nino Dvali", region: "Georgia", city: "Batumi", totalOrders: 2, totalSpent: 46.00, joinDate: "2026-02-22" },
  { id: "U-38", name: "Zurab Maisuradze", region: "Georgia", city: "Kutaisi", totalOrders: 1, totalSpent: 38.00, joinDate: "2026-03-15" },
  // Exhibition Batch 2 — Baku additions
  { id: "U-39", name: "Əli Nəsirov", region: "Baku", city: "Khatai", totalOrders: 2, totalSpent: 51.00, joinDate: "2026-03-20" },
  { id: "U-40", name: "Həsən Babayev", region: "Baku", city: "Sabail", totalOrders: 3, totalSpent: 73.00, joinDate: "2026-01-28" },
  { id: "U-41", name: "Xəyal Sultanov", region: "Baku", city: "Yasamal", totalOrders: 1, totalSpent: 21.00, joinDate: "2026-04-01" },
  { id: "U-42", name: "Nərmin Əhmədova", region: "Baku", city: "Nasimi", totalOrders: 4, totalSpent: 112.00, joinDate: "2025-12-12" },
  { id: "U-43", name: "Cavid Həsənli", region: "Baku", city: "Binagadi", totalOrders: 2, totalSpent: 38.00, joinDate: "2026-02-15" },
  { id: "U-44", name: "Şəhriyar Qədimov", region: "Baku", city: "Surakhani", totalOrders: 1, totalSpent: 16.00, joinDate: "2026-04-10" },
  { id: "U-45", name: "İlahə Vəliyeva", region: "Baku", city: "Nizami", totalOrders: 3, totalSpent: 67.00, joinDate: "2026-01-05" },
  { id: "U-46", name: "Murad Əsgərov", region: "Baku", city: "Narimanov", totalOrders: 0, totalSpent: 0, joinDate: "2026-04-15" },
  { id: "U-47", name: "Fidan Rzayeva", region: "Baku", city: "Sabail", totalOrders: 2, totalSpent: 48.00, joinDate: "2026-02-28" },
  { id: "U-48", name: "Ruslan Mirzəyev", region: "Baku", city: "Khatai", totalOrders: 5, totalSpent: 163.00, joinDate: "2025-11-25" },
  { id: "U-49", name: "Aytac Hümbətova", region: "Baku", city: "Yasamal", totalOrders: 1, totalSpent: 24.00, joinDate: "2026-03-08" },
  { id: "U-50", name: "Rəvan Abdullayev", region: "Baku", city: "Binagadi", totalOrders: 2, totalSpent: 56.00, joinDate: "2026-01-18" },
  { id: "U-51", name: "Təranə İsmayılova", region: "Baku", city: "Nasimi", totalOrders: 1, totalSpent: 18.00, joinDate: "2026-04-02" },
  { id: "U-52", name: "Üzeyir Məmmədov", region: "Baku", city: "Sabail", totalOrders: 3, totalSpent: 91.00, joinDate: "2025-12-30" },
  // Exhibition Batch 3 — More Turkey
  { id: "U-53", name: "Aylin Çelik", region: "Turkey", city: "Izmir", totalOrders: 1, totalSpent: 29.00, joinDate: "2026-03-18" },
  { id: "U-54", name: "Caner Özdemir", region: "Turkey", city: "Mugla", totalOrders: 2, totalSpent: 52.00, joinDate: "2026-02-12" },
  { id: "U-55", name: "Mert Koç", region: "Turkey", city: "Istanbul", totalOrders: 1, totalSpent: 33.00, joinDate: "2026-04-05" },
  { id: "U-56", name: "Selin Arslan", region: "Turkey", city: "Ankara", totalOrders: 2, totalSpent: 46.00, joinDate: "2026-03-01" },
  { id: "U-57", name: "Oğuzhan Yıldız", region: "Turkey", city: "Istanbul", totalOrders: 0, totalSpent: 0, joinDate: "2026-04-18" },
  { id: "U-58", name: "Elif Güneş", region: "Turkey", city: "Izmir", totalOrders: 3, totalSpent: 87.00, joinDate: "2026-01-30" },
  // Exhibition Batch 4 — More Georgia
  { id: "U-59", name: "Lasha Tsitsishvili", region: "Georgia", city: "Tbilisi", totalOrders: 1, totalSpent: 21.00, joinDate: "2026-03-22" },
  { id: "U-60", name: "Mariam Beridze", region: "Georgia", city: "Batumi", totalOrders: 2, totalSpent: 44.00, joinDate: "2026-02-08" },
  // Exhibition Batch 5 — More Sumgayit & Regional
  { id: "U-61", name: "Ramil Əlizadə", region: "Sumgayit", city: "Center", totalOrders: 2, totalSpent: 41.00, joinDate: "2026-02-20" },
  { id: "U-62", name: "Günel Nəbiyeva", region: "Sumgayit", city: "Coastal", totalOrders: 1, totalSpent: 18.00, joinDate: "2026-03-30" },
  { id: "U-63", name: "Eldar Məcidov", region: "Regional AZ", city: "Quba", totalOrders: 1, totalSpent: 29.00, joinDate: "2026-04-01" },
  { id: "U-64", name: "Aygün Səfərova", region: "Regional AZ", city: "Zaqatala", totalOrders: 0, totalSpent: 0, joinDate: "2026-04-12" },
  { id: "U-65", name: "Teymur Bayramov", region: "Baku", city: "Sabail", totalOrders: 4, totalSpent: 98.00, joinDate: "2025-12-08" },
];

export default function UsersPage() {
  const [customers, setCustomers] = usePersistedState<Customer[]>("164b_customers", defaultCustomers);
  const [search, setSearch] = useState("");
  const [filterRegion, setFilterRegion] = useState("ALL");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const [newRegion, setNewRegion] = useState("Baku");
  const [newCity, setNewCity] = useState("");

  const totalUsers = customers.length;
  const totalRev = customers.reduce((s, c) => s + c.totalSpent, 0);
  const totalOrders = customers.reduce((s, c) => s + c.totalOrders, 0);
  const avgOrderVal = totalOrders > 0 ? totalRev / totalOrders : 0;
  const inactiveUsers = customers.filter(c => c.totalOrders === 0).length;

  const regions = ["ALL", ...Array.from(new Set(customers.map(c => c.region)))];
  const filtered = customers.filter(c => {
    const matchRegion = filterRegion === "ALL" || c.region === filterRegion;
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.city.toLowerCase().includes(search.toLowerCase());
    return matchRegion && matchSearch;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newCity.trim()) return;
    const newCustomer: Customer = {
      id: `U-${Date.now().toString().slice(-4)}`,
      name: newName.trim(), region: newRegion, city: newCity.trim(),
      totalOrders: 0, totalSpent: 0,
      joinDate: new Date().toISOString().split("T")[0],
    };
    setCustomers((prev: Customer[]) => [newCustomer, ...prev]);
    setNewName(""); setNewCity(""); setShowAddForm(false);
  };

  const handleRemove = (id: string) => {
    if (!confirm("Remove this customer? This cannot be undone.")) return;
    setCustomers((prev: Customer[]) => prev.filter(c => c.id !== id));
  };

  const handleEditSave = (id: string, name: string, city: string) => {
    setCustomers((prev: Customer[]) => prev.map(c => c.id === id ? { ...c, name, city } : c));
    setEditingId(null);
  };

  return (
    <div className="space-y-6 font-mono animate-fade-in pb-16">
      <header className="border-b border-zinc-800 pb-6">
        <div className="text-[10px] text-purple-400 font-bold tracking-widest uppercase mb-1">CUSTOMER MANAGEMENT</div>
        <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans">Users & Customers</h1>
        <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">Add, edit, and manage your customer base — all changes auto-saved</p>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded"><div className="text-[9px] text-zinc-500 uppercase">Total Users</div><div className="text-2xl font-bold text-white mt-1">{totalUsers}</div></div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded"><div className="text-[9px] text-zinc-500 uppercase">Total Revenue</div><div className="text-2xl font-bold text-emerald-400 mt-1">${totalRev.toFixed(2)}</div></div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded"><div className="text-[9px] text-zinc-500 uppercase">Total Orders</div><div className="text-2xl font-bold text-cyan-400 mt-1">{totalOrders}</div></div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded"><div className="text-[9px] text-zinc-500 uppercase">Avg Order Value</div><div className="text-2xl font-bold text-white mt-1">${avgOrderVal.toFixed(2)}</div></div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded"><div className="text-[9px] text-amber-500 uppercase">Inactive (0 orders)</div><div className="text-2xl font-bold text-amber-400 mt-1">{inactiveUsers}</div></div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        <input type="text" placeholder="Search by name or city..." value={search} onChange={e => setSearch(e.target.value)}
          className="flex-1 bg-zinc-950 border border-zinc-800 rounded p-2.5 text-xs text-white placeholder-zinc-600 focus:border-purple-500 focus:outline-none font-sans" />
        <div className="flex space-x-1">
          {regions.map(r => (
            <button key={r} onClick={() => setFilterRegion(r)}
              className={`px-2 py-1.5 text-[10px] font-bold rounded uppercase tracking-wider transition-colors ${filterRegion === r ? "bg-zinc-800 text-purple-400 border border-purple-500/40" : "text-zinc-500 hover:text-white"}`}>
              {r}
            </button>
          ))}
        </div>
        <button onClick={() => setShowAddForm(!showAddForm)}
          className={`px-4 py-2 font-bold text-xs uppercase tracking-wider rounded transition-colors ${showAddForm ? "bg-zinc-800 text-white" : "bg-purple-600 hover:bg-purple-500 text-black"}`}>
          {showAddForm ? "✕ Cancel" : "+ Add Customer"}
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <form onSubmit={handleAdd} className="bg-zinc-900 border border-purple-500/30 p-4 rounded space-y-3 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input type="text" placeholder="Full Name" value={newName} onChange={e => setNewName(e.target.value)} required
              className="bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-purple-500 focus:outline-none font-sans" />
            <select value={newRegion} onChange={e => setNewRegion(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-purple-500 focus:outline-none">
              <option value="Baku">Baku</option><option value="Sumgayit">Sumgayit</option><option value="Regional AZ">Regional AZ</option>
              <option value="Turkey">Turkey</option><option value="Georgia">Georgia</option>
            </select>
            <input type="text" placeholder="City / District" value={newCity} onChange={e => setNewCity(e.target.value)} required
              className="bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-purple-500 focus:outline-none font-sans" />
          </div>
          <button type="submit" className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-black font-bold text-xs uppercase rounded tracking-wider">Add Customer</button>
        </form>
      )}

      {/* Customer Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded overflow-hidden shadow-md">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
          <table className="w-full text-left text-sm font-sans">
            <thead className="bg-zinc-950 border-b border-zinc-800 text-zinc-500 tracking-widest uppercase text-[10px] font-mono sticky top-0 z-10">
              <tr>
                <th className="p-3 font-normal">ID</th>
                <th className="p-3 font-normal">Customer Name</th>
                <th className="p-3 font-normal">Region</th>
                <th className="p-3 font-normal">City</th>
                <th className="p-3 font-normal text-center">Orders</th>
                <th className="p-3 font-normal text-right">Total Spent</th>
                <th className="p-3 font-normal">Joined</th>
                <th className="p-3 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50 text-zinc-300 font-mono text-xs">
              {filtered.map(c => (
                <tr key={c.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="p-3 text-zinc-500 font-bold">{c.id}</td>
                  <td className="p-3">
                    {editingId === c.id ? (
                      <input type="text" defaultValue={c.name} id={`edit-name-${c.id}`}
                        className="bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-xs text-white w-full focus:outline-none" />
                    ) : (
                      <span className="font-bold text-white font-sans">{c.name}</span>
                    )}
                    {c.totalOrders === 0 && <span className="text-[8px] text-amber-500 ml-2 font-mono">INACTIVE</span>}
                  </td>
                  <td className="p-3">
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                      c.region === "Baku" ? "bg-cyan-950 text-cyan-400" : c.region === "Turkey" ? "bg-rose-950 text-rose-400" :
                      c.region === "Georgia" ? "bg-emerald-950 text-emerald-400" : c.region === "Sumgayit" ? "bg-purple-950 text-purple-400" : "bg-amber-950 text-amber-400"
                    }`}>{c.region}</span>
                  </td>
                  <td className="p-3 text-zinc-400">
                    {editingId === c.id ? (
                      <input type="text" defaultValue={c.city} id={`edit-city-${c.id}`}
                        className="bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-xs text-white w-full focus:outline-none" />
                    ) : c.city}
                  </td>
                  <td className="p-3 text-center font-bold">{c.totalOrders}</td>
                  <td className="p-3 text-right font-bold text-emerald-400">{c.totalSpent > 0 ? `$${c.totalSpent.toFixed(2)}` : "$0.00"}</td>
                  <td className="p-3 text-zinc-500">{c.joinDate}</td>
                  <td className="p-3 text-right space-x-1">
                    {editingId === c.id ? (
                      <button onClick={() => {
                        const nameEl = document.getElementById(`edit-name-${c.id}`) as HTMLInputElement;
                        const cityEl = document.getElementById(`edit-city-${c.id}`) as HTMLInputElement;
                        handleEditSave(c.id, nameEl?.value || c.name, cityEl?.value || c.city);
                      }} className="px-2 py-1 bg-emerald-600 text-black text-[9px] font-bold rounded">Save</button>
                    ) : (
                      <button onClick={() => setEditingId(c.id)} className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-[9px] font-bold rounded">Edit</button>
                    )}
                    <button onClick={() => handleRemove(c.id)} className="px-2 py-1 bg-zinc-800 hover:bg-rose-900 text-zinc-500 hover:text-rose-400 text-[9px] font-bold rounded">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-3 bg-zinc-950 border-t border-zinc-800 text-[10px] text-zinc-500 font-mono text-center">
          Showing {filtered.length} of {totalUsers} customers
        </div>
      </div>
    </div>
  );
}
