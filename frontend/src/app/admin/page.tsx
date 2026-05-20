"use client";

import React, { useState, useEffect } from "react";
import MainChart from "@/components/terminal/MainChart";

type Language = "EN" | "TR" | "RU";

const dashTranslations = {
  EN: {
    title: "ICDE Command Center",
    subtitle: "Global Ecosystem Overview & Decision Support",
    kpiGross: "Active Capital Fund",
    kpiCosts: "Total Spent Since Launch",
    kpiNet: "Monthly Recurring Earnings",
    kpiTurnover: "Inventory Turnover",
    terminalTitle: "Terminal Engine // Live Analysis Integration",
    terminalDesc: "Real-time index calculations & XAI confidence metrics fed from global sales traces.",
    btnTerminal: "Launch Full Terminal Analysis Engine",
    insightsTitle: "System Intelligence & Automation",
    insightsSim: "Digital Twin Status",
    simActive: "ROBUST MONTE CARLO LOOP ACTIVE",
    insight1: "High cart acceleration detected in Yasamal & Nasimi districts. Auto-buffer active.",
    insight2: "Current cost basis optimized around $14.20/unit via dynamic 3D nesting.",
  },
  TR: {
    title: "ICDE Komuta Merkezi",
    subtitle: "Küresel Ekosistem Genel Bakışı ve Karar Destek",
    kpiGross: "Aktif Sermaye Fonu",
    kpiCosts: "Lansmandan Bu Yana Harcama",
    kpiNet: "Aylık Düzenli Kazanç",
    kpiTurnover: "Stok Devir Hızı",
    terminalTitle: "Terminal Motoru // Canlı Analiz Entegrasyonu",
    terminalDesc: "Küresel satış izlerinden beslenen gerçek zamanlı endeks hesaplamaları ve yapay zeka güven metrikleri.",
    btnTerminal: "Tam Terminal Analiz Motorunu Başlat",
    insightsTitle: "Sistem İstihbaratı ve Otomasyon",
    insightsSim: "Dijital İkiz Durumu",
    simActive: "GÜÇLÜ MONTE CARLO DÖNGÜSÜ AKTİF",
    insight1: "Yasamal ve Nesimi ilçelerinde yüksek sepet ivmesi tespit edildi. Otomatik tampon aktif.",
    insight2: "Mevcut maliyet temeli, dinamik 3D yerleştirme ile birim başına 14,20$ civarında optimize edildi.",
  },
  RU: {
    title: "Командный центр ICDE",
    subtitle: "Глобальный обзор экосистемы и поддержка решений",
    kpiGross: "Активный фонд капитала",
    kpiCosts: "Всего потрачено с запуска",
    kpiNet: "Ежемесячный доход",
    kpiTurnover: "Оборачиваемость запасов",
    terminalTitle: "Движок терминала // Интеграция живого анализа",
    terminalDesc: "Расчеты индексов в реальном времени и метрики уверенности XAI из глобальных данных продаж.",
    btnTerminal: "Запустить полный движок анализа терминала",
    insightsTitle: "Системный интеллект и автоматизация",
    insightsSim: "Статус цифрового двойника",
    simActive: "АКТИВЕН ЦИКЛ МОНТЕ-КАРЛО",
    insight1: "Высокое ускорение корзины в Ясамальском и Насиминском районах. Авто-буфер активен.",
    insight2: "Базовая стоимость оптимизирована на уровне $14.20/ед. за счет 3D нестинга.",
  },
};

export default function AdminDashboard() {
  const [lang, setLang] = useState<Language>("EN");

  useEffect(() => {
    const storedLang = localStorage.getItem("164b_lang") as Language;
    if (storedLang && ["EN", "TR", "RU"].includes(storedLang)) {
      setLang(storedLang);
    }

    const handleUpdate = () => {
      const uLang = localStorage.getItem("164b_lang") as Language;
      if (uLang && ["EN", "TR", "RU"].includes(uLang)) setLang(uLang);
    };

    window.addEventListener("storage", handleUpdate);
    window.addEventListener("164b_settings_update", handleUpdate);
    return () => {
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("164b_settings_update", handleUpdate);
    };
  }, []);

  const t = dashTranslations[lang];

  return (
    <div className="space-y-8 font-mono animate-fade-in">
      
      {/* Header */}
      <header className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <div className="text-[10px] text-orange-500 font-bold tracking-widest uppercase mb-1">
            BAKU CENTRAL COMMERCE ENGINE
          </div>
          <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans">
            {t.title}
          </h1>
          <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">
            {t.subtitle}
          </p>
        </div>

        <a
          href="/admin/terminal"
          className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-black font-bold uppercase tracking-wider text-xs transition-colors rounded-sm flex items-center space-x-2"
        >
          <span>⚡</span>
          <span>{t.btnTerminal}</span>
        </a>
      </header>

      {/* Target Monthly Financial Baselines KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Active Capital Fund KPI */}
        <div className="bg-zinc-900 border border-zinc-800 p-5 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-zinc-700 group-hover:bg-white transition-colors" />
          <div className="text-zinc-500 text-[10px] tracking-widest uppercase mb-3 font-bold">
            {t.kpiGross}
          </div>
          <div className="text-3xl font-extrabold text-white font-mono tracking-tight">
            $2,147.30 <span className="text-xs text-zinc-500">USD</span>
          </div>
          <div className="text-orange-500 text-[10px] mt-2 font-mono flex justify-between">
            <span>~3,650.41 AZN</span>
            <span>▲ Secure</span>
          </div>
        </div>

        {/* Total Spent Since Launch KPI */}
        <div className="bg-zinc-900 border border-zinc-800 p-5 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-rose-500/40 group-hover:bg-rose-500 transition-colors" />
          <div className="text-zinc-500 text-[10px] tracking-widest uppercase mb-3 font-bold">
            {t.kpiCosts}
          </div>
          <div className="text-3xl font-extrabold text-rose-400 font-mono tracking-tight">
            $7,123.45 <span className="text-xs text-zinc-500">USD</span>
          </div>
          <div className="text-rose-400 text-[10px] mt-2 font-mono flex justify-between">
            <span>~12,109.87 AZN</span>
            <span>▼ Initial Outlay</span>
          </div>
        </div>

        {/* Monthly Recurring Earnings KPI */}
        <div className="bg-zinc-900 border border-zinc-800 p-5 flex flex-col justify-between relative overflow-hidden group shadow-lg">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-orange-500" />
          <div className="text-orange-500 text-[10px] tracking-widest uppercase mb-3 font-bold flex items-center justify-between">
            <span>{t.kpiNet}</span>
            <span className="animate-pulse">●</span>
          </div>
          <div className="text-2xl sm:text-xl md:text-2xl font-extrabold text-orange-400 font-mono tracking-tight">
            $847 — $1,143 <span className="text-xs text-orange-600">USD</span>
          </div>
          <div className="text-orange-500 text-[10px] mt-2 font-mono font-bold flex justify-between">
            <span>~1,639.99 AZN Avg</span>
            <span>✔ Active Stream</span>
          </div>
        </div>

        {/* Turnover KPI */}
        <div className="bg-zinc-900 border border-zinc-800 p-5 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-cyan-500/40 group-hover:bg-cyan-500 transition-colors" />
          <div className="text-zinc-500 text-[10px] tracking-widest uppercase mb-3 font-bold">
            {t.kpiTurnover}
          </div>
          <div className="text-3xl font-extrabold text-white font-mono tracking-tight">
            4.8x
          </div>
          <div className="text-cyan-500 text-[10px] mt-2 font-mono">
            ✦ Velocity Optimized
          </div>
        </div>

      </div>

      {/* Embedded Terminal Live Analysis Section */}
      <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-800 pb-4 gap-2">
          <div>
            <h2 className="text-sm font-bold tracking-widest uppercase text-white font-mono flex items-center space-x-2">
              <span className="text-orange-500">●</span>
              <span>{t.terminalTitle}</span>
            </h2>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              {t.terminalDesc}
            </p>
          </div>
          
          <span className="text-[10px] bg-zinc-900 border border-zinc-700 text-zinc-400 font-mono px-2.5 py-1 rounded">
            SOURCE: REALTIME_WS_PIPELINE
          </span>
        </div>

        {/* Scaled/Embedded MainChart inside Dashboard */}
        <div className="w-full bg-zinc-900/50 rounded border border-zinc-800/80 p-2 overflow-hidden">
          <MainChart />
        </div>
      </div>

      {/* Secondary Automation & Simulation Streams Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Insights Stream */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-white font-mono border-b border-zinc-800 pb-2">
              🧠 {t.insightsTitle}
            </h3>
            
            <div className="space-y-3 text-xs text-zinc-400 mt-4">
              <div className="p-3 bg-zinc-950 rounded border border-zinc-800/60 leading-relaxed">
                <span className="text-orange-500 font-bold block mb-1">[AUTO_BUFFER]</span>
                {t.insight1}
              </div>

              <div className="p-3 bg-zinc-950 rounded border border-zinc-800/60 leading-relaxed">
                <span className="text-cyan-500 font-bold block mb-1">[NESTING_INTEL]</span>
                {t.insight2}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800 text-[10px] text-zinc-600 tracking-widest uppercase">
            MODEL DRIFT: <span className="text-orange-500 font-bold">STABLE (2.1%)</span>
          </div>
        </div>

        {/* Digital Twin Status Frame */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-white font-mono border-b border-zinc-800 pb-2">
              ⬢ {t.insightsSim}
            </h3>

            <div className="mt-8 flex flex-col items-center justify-center py-6 text-center">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-orange-500/20 animate-ping" />
                <div className="absolute inset-2 rounded-full border border-orange-500 animate-spin" />
                <span className="text-orange-500 text-xl font-bold font-sans">164</span>
              </div>

              <div className="mt-4 text-xs font-bold text-white uppercase tracking-wider">
                {t.simActive}
              </div>
              <p className="text-[10px] text-zinc-500 max-w-xs mt-1">
                Continuous counterfactual sampling running across 6 local Baku district delivery coordinates.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800 flex justify-between items-center text-[10px] text-zinc-500">
            <span>LAST EVALUATION: JUST NOW</span>
            <a href="/admin/logistics" className="text-orange-500 hover:underline uppercase font-bold">
              View Production Queues →
            </a>
          </div>
        </div>

      </div>

    </div>
  );
}
