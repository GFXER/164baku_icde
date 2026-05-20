"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAIAutopilot } from "@/hooks/useAIAutopilot";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [aiStatus, setAiStatus] = useState<{ lastRun: string; status: string } | null>(null);

  // Mount AI Autopilot — runs background processing
  useAIAutopilot();

  useEffect(() => {
    const storedTheme = localStorage.getItem("164b_theme") as "dark" | "light";
    if (storedTheme && ["dark", "light"].includes(storedTheme)) setTheme(storedTheme);

    const handleUpdate = () => {
      const uTheme = localStorage.getItem("164b_theme") as "dark" | "light";
      if (uTheme && ["dark", "light"].includes(uTheme)) setTheme(uTheme);
    };

    // Poll AI status
    const aiPoll = setInterval(() => {
      try {
        const s = JSON.parse(localStorage.getItem("164b_ai_status") || "null");
        setAiStatus(s);
      } catch { /* silent */ }
    }, 5000);

    window.addEventListener("storage", handleUpdate);
    window.addEventListener("164b_settings_update", handleUpdate);
    return () => {
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("164b_settings_update", handleUpdate);
      clearInterval(aiPoll);
    };
  }, []);

  const isCurrent = (path: string) => {
    if (path === "/admin" && pathname === "/admin") return true;
    if (path !== "/admin" && pathname?.startsWith(path)) return true;
    return false;
  };

  const navLinkClass = (path: string) => {
    const active = isCurrent(path);
    return `flex items-center px-3 py-2 rounded text-xs tracking-wider uppercase font-bold transition-all relative ${
      active
        ? theme === "dark"
          ? "bg-zinc-800/80 text-white border-l-2 border-orange-500 pl-4 font-black shadow-sm"
          : "bg-zinc-200 text-black border-l-2 border-orange-600 pl-4 font-black shadow-sm"
        : theme === "dark"
        ? "text-zinc-400 hover:text-white hover:bg-zinc-900/50"
        : "text-zinc-600 hover:text-black hover:bg-zinc-200/50"
    }`;
  };

  const catLabel = `text-[10px] tracking-widest uppercase font-bold px-1 mb-1 ${theme === "dark" ? "text-zinc-600" : "text-zinc-400"}`;

  return (
    <div className={`min-h-screen font-mono flex transition-colors duration-500 ${theme === "dark" ? "bg-zinc-950 text-zinc-300" : "bg-zinc-100 text-zinc-900"}`}>
      
      {/* Sidebar */}
      <aside className={`w-64 border-r flex flex-col p-5 space-y-5 flex-shrink-0 overflow-y-auto transition-colors ${
        theme === "dark" ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-300"
      }`}>
        
        {/* Brand */}
        <div className="border-b border-zinc-800/40 pb-4 flex items-center justify-between">
          <a href="/" className="text-xl font-extrabold tracking-tighter uppercase font-sans">
            <span className="text-orange-500">164B</span> // LAB
          </a>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-orange-500/10 text-orange-500 border border-orange-500/20 font-bold">BAKU</span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col space-y-4 flex-grow pr-1">
          
          <div className="space-y-1">
            <div className={catLabel}>OVERVIEW</div>
            <a href="/admin" className={navLinkClass("/admin")}><span className="mr-2">⚡</span>Dashboard Overview</a>
          </div>

          <div className="space-y-1">
            <div className={catLabel}>COMMERCE</div>
            <a href="/admin/products" className={navLinkClass("/admin/products")}><span className="mr-2">📦</span>Commerce & Catalog</a>
            <a href="/admin/users" className={navLinkClass("/admin/users")}><span className="mr-2">👤</span>Users & Customers</a>
            <a href="/admin/orders" className={navLinkClass("/admin/orders")}><span className="mr-2">📋</span>Order Management</a>
            <a href="/admin/marketing" className={navLinkClass("/admin/marketing")}><span className="mr-2">📧</span>Email Marketing</a>
          </div>

          <div className="space-y-1">
            <div className={catLabel}>DEMAND INTEL</div>
            <a href="/admin/roadmap" className={navLinkClass("/admin/roadmap")}><span className="mr-2">📖</span>Expansion Guide</a>
            <a href="/admin/heatmap" className={navLinkClass("/admin/heatmap")}><span className="mr-2">🔥</span>Baku Demand Heatmap</a>
          </div>

          <div className="space-y-1">
            <div className={catLabel}>FINANCIALS</div>
            <a href="/admin/funds" className={navLinkClass("/admin/funds")}><span className="mr-2">💰</span>Operational Funds</a>
            <a href="/admin/profitability" className={navLinkClass("/admin/profitability")}><span className="mr-2">📊</span>Profitability Engine</a>
          </div>

          <div className="space-y-1 pt-2 border-t border-zinc-800/40">
            <div className={catLabel}>SYSTEM CONTROL</div>
            <a href="/admin/logistics" className={navLinkClass("/admin/logistics")}><span className="mr-2">🖨️</span>Production Queue</a>
            <a href="/admin/terminal" className={navLinkClass("/admin/terminal")}><span className="mr-2">{isCurrent("/admin/terminal") ? "🔓" : "🔒"}</span>Terminal (Secured)</a>
            <a href="/admin/database" className={navLinkClass("/admin/database")}><span className="mr-2">🗄️</span>Database & Import</a>
            <a href="/admin/customs" className={navLinkClass("/admin/customs")}><span className="mr-2">🛂</span>Smart Customs</a>
            <a href="/admin/settings" className={navLinkClass("/admin/settings")}><span className="mr-2">🛠️</span>Settings & Language</a>
          </div>

        </nav>

        {/* AI Autopilot Status + Footer */}
        <div className="mt-auto pt-4 border-t border-zinc-800/40 space-y-2">
          <div className={`p-2 rounded border text-[10px] font-bold uppercase tracking-wide flex items-center justify-between ${
            aiStatus?.status === "active"
              ? "bg-orange-500/5 border-orange-500/20 text-orange-400"
              : "bg-zinc-900 border-zinc-800 text-zinc-500"
          }`}>
            <span>🤖 AI AUTOPILOT</span>
            <span className={aiStatus?.status === "active" ? "animate-pulse" : ""}>
              {aiStatus?.status === "active" ? "● LIVE" : "○ IDLE"}
            </span>
          </div>
          <div className={`text-[10px] tracking-tight flex justify-between items-center ${theme === "dark" ? "text-zinc-600" : "text-zinc-500"}`}>
            <span>STATUS: ONLINE</span>
            <span className="text-orange-500">● AZ_HUB</span>
          </div>
        </div>

      </aside>

      <main className="flex-1 overflow-y-auto p-8 lg:p-12">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
