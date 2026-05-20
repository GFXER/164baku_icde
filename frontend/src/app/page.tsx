"use client";

import React, { useState, useEffect } from "react";
import SpinningRim from "@/components/SpinningRim";

type Language = "EN" | "TR" | "RU";

const translations = {
  EN: {
    welcome: "WELCOME BOSS",
    subtitle: "164Baku Intelligent Commerce & Design Ecosystem",
    hub: "Current Hub: Baku, AZ — Global Expansion Roadmap Activated (Worldwide Shipping Soon)",
    navTitle: "Directable Core Hub Navigation",
    btnDashboard: "Command Center Dashboard",
    btnCatalog: "Commerce Catalog (Add/Sort)",
    btnHeatmap: "Baku Demand Heatmap",
    btnFunds: "Operational Funds & Costs",
    btnCustoms: "Smart Customs Gateway",
    btnSettings: "System Settings",
  },
  TR: {
    welcome: "HOŞ GELDİN PATRON",
    subtitle: "164Baku Akıllı Ticaret ve Tasarım Ekosistemi",
    hub: "Mevcut Merkez: Bakü, AZ — Küresel Genişleme Yol Haritası Aktif",
    navTitle: "Yönlendirilebilir Çekirdek Merkez Gezinmesi",
    btnDashboard: "Komuta Merkezi Panosu",
    btnCatalog: "Ticaret Kataloğu (Ekle/Sırala)",
    btnHeatmap: "Bakü Talep Isı Haritası",
    btnFunds: "Operasyonel Fonlar ve Maliyetler",
    btnCustoms: "Akıllı Gümrük Geçidi",
    btnSettings: "Sistem Ayarları",
  },
  RU: {
    welcome: "ДОБРО ПОЖАЛОВАТЬ, БОСС",
    subtitle: "164Baku Интеллектуальная Экосистема Коммерции и Дизайна",
    hub: "Текущий хаб: Баку, AZ — Дорожная карта глобального расширения активна",
    navTitle: "Прямая навигация по основному центру",
    btnDashboard: "Панель командного центра",
    btnCatalog: "Каталог коммерции (Добавить/Сорт)",
    btnHeatmap: "Тепловая карта спроса Баку",
    btnFunds: "Операционные фонды и затраты",
    btnCustoms: "Шлюз Smart Customs",
    btnSettings: "Настройки системы",
  },
};

export default function HomePage() {
  const [lang, setLang] = useState<Language>("EN");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const storedLang = localStorage.getItem("164b_lang") as Language;
    if (storedLang && ["EN", "TR", "RU"].includes(storedLang)) setLang(storedLang);
    const storedTheme = localStorage.getItem("164b_theme") as "dark" | "light";
    if (storedTheme && ["dark", "light"].includes(storedTheme)) setTheme(storedTheme);

    const handleStorageChange = () => {
      const uLang = localStorage.getItem("164b_lang") as Language;
      if (uLang && ["EN", "TR", "RU"].includes(uLang)) setLang(uLang);
      const uTheme = localStorage.getItem("164b_theme") as "dark" | "light";
      if (uTheme && ["dark", "light"].includes(uTheme)) setTheme(uTheme);
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("164b_settings_update", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("164b_settings_update", handleStorageChange);
    };
  }, []);

  const t = translations[lang];

  const handleLangSelect = (selectedLang: Language) => {
    setLang(selectedLang);
    localStorage.setItem("164b_lang", selectedLang);
    window.dispatchEvent(new Event("164b_settings_update"));
  };

  const handleThemeToggle = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("164b_theme", nextTheme);
    window.dispatchEvent(new Event("164b_settings_update"));
  };

  return (
    <div className={`min-h-screen font-mono flex flex-col transition-colors duration-500 ${theme === "dark" ? "bg-zinc-950 text-zinc-200" : "bg-zinc-100 text-zinc-900"}`}>
      
      {/* Top Banner */}
      <div className="w-full bg-gradient-to-r from-orange-600 via-amber-600 to-orange-600 py-2.5 px-4 text-center text-xs font-bold text-black uppercase tracking-wider shadow-md">
        <span className="inline-block animate-pulse mr-2">🌐</span>
        {t.hub}
      </div>

      <div className="flex-grow max-w-7xl w-full mx-auto p-6 lg:p-12 flex flex-col justify-between">
        
        {/* Header */}
        <header className="flex justify-between items-center pb-6 border-b border-zinc-800/40">
          <div className="flex items-center space-x-3">
            <span className="text-xl font-bold tracking-tighter uppercase font-sans">
              <span className="text-orange-500">164BAKU</span> // PORTAL
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleThemeToggle}
              className={`px-3 py-1 text-xs border rounded transition-all uppercase tracking-widest ${
                theme === "dark"
                  ? "bg-zinc-900 border-zinc-700 hover:border-white text-zinc-400 hover:text-white"
                  : "bg-white border-zinc-300 hover:border-black text-zinc-600 hover:text-black"
              }`}
            >
              {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>
        </header>

        {/* Central Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-8 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-8">
            
            <div>
              <div className="inline-block px-3 py-1 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold tracking-widest mb-4 uppercase rounded-sm">
                BIOMETRIC SECURE GATEWAY
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tighter uppercase font-sans bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-500 drop-shadow-sm">
                {t.welcome}
              </h1>
              <p className={`mt-3 text-sm tracking-widest uppercase font-mono ${theme === "dark" ? "text-zinc-400" : "text-zinc-600"}`}>
                {t.subtitle}
              </p>
            </div>

            {/* Navigation Buttons */}
            <div className="space-y-3">
              <div className={`text-xs font-bold tracking-widest uppercase ${theme === "dark" ? "text-zinc-500" : "text-zinc-500"}`}>
                ⚡ {t.navTitle}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
                <a href="/admin" className="group relative px-4 py-3 bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-800 hover:border-orange-500 rounded text-left transition-all overflow-hidden flex items-center justify-between">
                  <span className="absolute inset-y-0 left-0 w-1 bg-orange-500 group-hover:w-1.5 transition-all" />
                  <span className="text-xs font-bold tracking-wider text-zinc-300 group-hover:text-white uppercase pl-2">{t.btnDashboard}</span>
                  <span className="text-zinc-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all">→</span>
                </a>

                <a href="/admin/products" className="group relative px-4 py-3 bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-800 hover:border-cyan-500 rounded text-left transition-all overflow-hidden flex items-center justify-between">
                  <span className="absolute inset-y-0 left-0 w-1 bg-cyan-500 group-hover:w-1.5 transition-all" />
                  <span className="text-xs font-bold tracking-wider text-zinc-300 group-hover:text-white uppercase pl-2">{t.btnCatalog}</span>
                  <span className="text-zinc-600 group-hover:text-cyan-500 group-hover:translate-x-1 transition-all">→</span>
                </a>

                <a href="/admin/heatmap" className="group relative px-4 py-3 bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-800 hover:border-amber-500 rounded text-left transition-all overflow-hidden flex items-center justify-between">
                  <span className="absolute inset-y-0 left-0 w-1 bg-amber-500 group-hover:w-1.5 transition-all" />
                  <span className="text-xs font-bold tracking-wider text-zinc-300 group-hover:text-white uppercase pl-2">{t.btnHeatmap}</span>
                  <span className="text-zinc-600 group-hover:text-amber-500 group-hover:translate-x-1 transition-all">→</span>
                </a>

                <a href="/admin/funds" className="group relative px-4 py-3 bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-800 hover:border-orange-400 rounded text-left transition-all overflow-hidden flex items-center justify-between">
                  <span className="absolute inset-y-0 left-0 w-1 bg-orange-400 group-hover:w-1.5 transition-all" />
                  <span className="text-xs font-bold tracking-wider text-zinc-300 group-hover:text-white uppercase pl-2">{t.btnFunds}</span>
                  <span className="text-zinc-600 group-hover:text-orange-400 group-hover:translate-x-1 transition-all">→</span>
                </a>

                <a href="/admin/customs" className="group relative px-4 py-3 bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-800 hover:border-purple-500 rounded text-left transition-all overflow-hidden flex items-center justify-between">
                  <span className="absolute inset-y-0 left-0 w-1 bg-purple-500 group-hover:w-1.5 transition-all" />
                  <span className="text-xs font-bold tracking-wider text-zinc-300 group-hover:text-white uppercase pl-2">{t.btnCustoms}</span>
                  <span className="text-zinc-600 group-hover:text-purple-500 group-hover:translate-x-1 transition-all">→</span>
                </a>

                <a href="/admin/settings" className="group relative px-4 py-3 bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-800 hover:border-zinc-400 rounded text-left transition-all overflow-hidden flex items-center justify-between">
                  <span className="absolute inset-y-0 left-0 w-1 bg-zinc-400 group-hover:w-1.5 transition-all" />
                  <span className="text-xs font-bold tracking-wider text-zinc-300 group-hover:text-white uppercase pl-2">{t.btnSettings}</span>
                  <span className="text-zinc-600 group-hover:text-zinc-400 group-hover:translate-x-1 transition-all">→</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: 3D O.Z MAE Rim */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className={`w-full rounded-2xl border p-2 backdrop-blur-md transition-all ${
              theme === "dark" 
                ? "bg-zinc-950/90 border-zinc-800/80 shadow-2xl shadow-orange-500/5" 
                : "bg-white border-zinc-200 shadow-xl"
            }`}>
              <SpinningRim />
            </div>
          </div>

        </div>

        {/* Footer */}
        <footer className="pt-8 border-t border-zinc-800/40 text-center text-xs tracking-widest text-zinc-600 flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          <div>© 2026 164BAKU PROTOTYPE & COMMERCE LABS</div>
          <div className="flex items-center space-x-4">
            <span className="text-orange-500 font-bold">● SYSTEM OPERATIONAL</span>
            <span className="text-zinc-500">v1.64.0-AZ</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
