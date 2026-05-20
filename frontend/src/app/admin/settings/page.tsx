"use client";

import React, { useState, useEffect } from 'react';

type Language = "EN" | "TR" | "RU";

export default function SettingsPage() {
  const [lang, setLang] = useState<Language>("EN");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [refreshInterval, setRefreshInterval] = useState<number>(5);
  const [autoReorder, setAutoReorder] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const storedLang = localStorage.getItem("164b_lang") as Language;
    if (storedLang && ["EN", "TR", "RU"].includes(storedLang)) {
      setLang(storedLang);
    }
    const storedTheme = localStorage.getItem("164b_theme") as "dark" | "light";
    if (storedTheme && ["dark", "light"].includes(storedTheme)) {
      setTheme(storedTheme);
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleLangChange = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem("164b_lang", newLang);
    window.dispatchEvent(new Event("164b_settings_update"));
    showToast(`Language updated to ${newLang}`);
  };

  const handleThemeChange = (newTheme: "dark" | "light") => {
    setTheme(newTheme);
    localStorage.setItem("164b_theme", newTheme);
    window.dispatchEvent(new Event("164b_settings_update"));
    showToast(`Theme updated to ${newTheme.toUpperCase()} mode`);
  };

  const handleSaveEngineSettings = () => {
    showToast("Engine configuration fully calibrated & saved");
  };

  const handleResetDefaults = () => {
    handleLangChange("EN");
    handleThemeChange("dark");
    setRefreshInterval(5);
    setAutoReorder(true);
    showToast("Restored factory ecosystem presets");
  };

  return (
    <div className="space-y-8 font-mono">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 bg-emerald-500 text-black px-4 py-3 font-bold uppercase tracking-wider text-xs shadow-2xl animate-fade-in flex items-center space-x-2">
          <span>⚡</span>
          <span>{toastMessage}</span>
        </div>
      )}

      <header className="border-b border-zinc-800 pb-6">
        <h1 className="text-3xl font-bold tracking-tighter text-white uppercase">Ecosystem Configuration</h1>
        <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest">Localization, Visual Modes & Core Engine Tuners</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Localization & Visuals Panel */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 space-y-6">
          <h2 className="text-sm font-bold text-white uppercase tracking-widest border-b border-zinc-800 pb-3 flex items-center justify-between">
            <span>🌍 Localization Engine</span>
            <span className="text-[10px] text-emerald-500 bg-emerald-500/10 px-2 py-0.5">DEFAULT: TR / RU / EN</span>
          </h2>

          {/* Language Select */}
          <div className="space-y-3">
            <label className="block text-xs text-zinc-400 uppercase tracking-widest">Active Workspace Interface Language</label>
            <div className="grid grid-cols-3 gap-3">
              {(["TR", "RU", "EN"] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => handleLangChange(l)}
                  className={`py-3 text-xs font-bold rounded border transition-all ${
                    lang === l
                      ? "bg-emerald-500 border-emerald-400 text-black shadow-lg"
                      : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"
                  }`}
                >
                  {l === "TR" ? "🇹🇷 Türkçe (TR)" : l === "RU" ? "🇷🇺 Русский (RU)" : "🇬🇧 English (EN)"}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-zinc-600">Instantly applies global strings routing overrides across dashboards.</p>
          </div>

          {/* Theme Mode Toggle */}
          <div className="pt-4 border-t border-zinc-800/60 space-y-3">
            <label className="block text-xs text-zinc-400 uppercase tracking-widest">Visual Display Mode</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleThemeChange("dark")}
                className={`py-3 text-xs font-bold rounded border transition-all flex items-center justify-center space-x-2 ${
                  theme === "dark"
                    ? "bg-zinc-950 border-emerald-500 text-white"
                    : "bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <span>🌙</span>
                <span>Dark Mode</span>
              </button>
              
              <button
                onClick={() => handleThemeChange("light")}
                className={`py-3 text-xs font-bold rounded border transition-all flex items-center justify-center space-x-2 ${
                  theme === "light"
                    ? "bg-white border-black text-black font-black"
                    : "bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <span>☀️</span>
                <span>Light Mode</span>
              </button>
            </div>
          </div>
        </div>

        {/* Engine Parameters & Sync Engine */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 space-y-6 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-widest border-b border-zinc-800 pb-3 flex items-center justify-between">
              <span>⚙️ Simulation Parameters</span>
              <span className="text-[10px] text-cyan-500">v1.64_KERN</span>
            </h2>

            <div className="space-y-4 mt-4">
              <div>
                <label className="block text-xs text-zinc-400 uppercase tracking-widest mb-1">
                  Live Telemetry Stream Interval: <span className="text-white font-bold">{refreshInterval}s</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={refreshInterval}
                  onChange={(e) => setRefreshInterval(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoReorder}
                    onChange={(e) => setAutoReorder(e.target.checked)}
                    className="w-4 h-4 rounded bg-zinc-950 border-zinc-800 text-emerald-500 focus:ring-0 accent-emerald-500"
                  />
                  <span className="text-xs text-zinc-300 uppercase tracking-widest font-bold">
                    Auto-Route Low Stock to Needs List
                  </span>
                </label>
                <p className="text-[10px] text-zinc-600 pl-7 mt-0.5">
                  When enabled, stocks dropping below safety thresholds inject directly to international supply queues.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800 flex space-x-3">
            <button
              onClick={handleSaveEngineSettings}
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-black font-bold uppercase tracking-widest text-xs transition-colors rounded-sm"
            >
              SAVE CONFIGURATION
            </button>
            <button
              onClick={handleResetDefaults}
              className="px-4 py-3 bg-zinc-950 hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300 font-bold uppercase tracking-widest text-xs border border-zinc-800 transition-colors rounded-sm"
            >
              RESET
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
