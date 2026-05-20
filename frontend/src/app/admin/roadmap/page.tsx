"use client";

import React from "react";
import { usePersistedState } from "@/hooks/usePersistedState";

interface Lesson {
  id: string;
  module: string;
  title: string;
  description: string;
  steps: string[];
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

const expansionCourse: { phase: string; title: string; targetDate: string; status: "ACTIVE" | "UPCOMING" | "PLANNING"; lessons: Lesson[] }[] = [
  {
    phase: "MODULE 1",
    title: "Caspian & Caucasus Foundation",
    targetDate: "Current Stage",
    status: "ACTIVE",
    lessons: [
      {
        id: "L1.1", module: "1", title: "Setting Up Your Local Production Hub",
        description: "Establish your first SLA 3D printing station for 1:64 scale custom rims in Baku.",
        steps: [
          "Purchase an SLA resin 3D printer (Elegoo Mars or Anycubic Photon recommended)",
          "Source high-tensile photopolymer resin — ABS-like for durability",
          "Set up a UV curing station with proper ventilation",
          "Calibrate print settings: 0.05mm layer height, 8s exposure for rims",
          "Test print your first batch of 4 rims — inspect for warping or layer lines"
        ],
        duration: "2 weeks", difficulty: "Beginner"
      },
      {
        id: "L1.2", module: "1", title: "Building Your Product Catalog",
        description: "Create a catalog of rim and decal designs that appeal to 1:64 collectors.",
        steps: [
          "Study popular 1:64 wheel styles: TE37, BBS RS, Work Meister, Advan",
          "Create or source 3D models (.STL files) for each design",
          "Design decal sheets using Adobe Illustrator or Inkscape",
          "Price rims at $8 and decals at $5 — test market acceptance",
          "Photograph products with proper lighting for your online store"
        ],
        duration: "1 week", difficulty: "Beginner"
      },
      {
        id: "L1.3", module: "1", title: "Local Distribution in Baku",
        description: "Set up delivery routes for your core Baku districts.",
        steps: [
          "Map your top districts: Sabail, Yasamal, Nasimi, Khatai, Narimanov",
          "Partner with a local courier service for same-day Baku delivery",
          "Set up a simple order form (Google Forms or website)",
          "Track orders in a spreadsheet or your ICDE dashboard",
          "Collect customer feedback on quality and packaging"
        ],
        duration: "1 week", difficulty: "Beginner"
      },
    ]
  },
  {
    phase: "MODULE 2",
    title: "Regional Expansion — Sumgayit & Beyond",
    targetDate: "Q3 2026",
    status: "UPCOMING",
    lessons: [
      {
        id: "L2.1", module: "2", title: "Expanding Beyond Baku City Limits",
        description: "Reach customers in Sumgayit, Ganja, and other Azerbaijan cities.",
        steps: [
          "Research shipping costs to Sumgayit (expect ~2-3 AZN per package)",
          "Set up relationships with Sürət Poçt or other national courier",
          "Adjust delivery expectations: 1-3 day transit outside Baku",
          "Create region-specific promotions for new city launches",
          "Monitor which products sell best in each region"
        ],
        duration: "2 weeks", difficulty: "Intermediate"
      },
      {
        id: "L2.2", module: "2", title: "Smart Customs — Importing Supplies",
        description: "Learn how to import resin, tools, and materials through Azerbaijan customs.",
        steps: [
          "Register on e-customs.gov.az for import declarations",
          "Learn the HS codes for photopolymer resin and 3D printer parts",
          "Use AliExpress/Alibaba for bulk resin orders — aim for 40kg batches",
          "Calculate duty + VAT: typically 18% on raw materials",
          "Keep all waybills and invoices organized for future reference"
        ],
        duration: "3 weeks", difficulty: "Intermediate"
      },
    ]
  },
  {
    phase: "MODULE 3",
    title: "International Bridge — Turkey & Georgia",
    targetDate: "Q1 2027",
    status: "PLANNING",
    lessons: [
      {
        id: "L3.1", module: "3", title: "Shipping to Turkey — Istanbul, Izmir, Ankara",
        description: "Set up cross-border fulfillment to your first international market.",
        steps: [
          "Research Turkey Post / Yurtiçi Kargo rates from Azerbaijan",
          "Set up multi-currency pricing (USD + TRY)",
          "Create Turkish-language product listings",
          "Understand Turkish import regulations for small parcels",
          "Build relationships with Turkish diecast hobby communities"
        ],
        duration: "4 weeks", difficulty: "Advanced"
      },
      {
        id: "L3.2", module: "3", title: "Georgia & Eastern Europe Routes",
        description: "Expand into Tbilisi, Batumi, and explore EU entry points.",
        steps: [
          "Map shipping routes: Baku → Tbilisi (land, ~8 hours)",
          "Research Georgian import rules for small commerce",
          "Test demand with a small batch to Georgian hobby collectors",
          "Consider a local fulfillment partner in Tbilisi",
          "Evaluate demand from Poland/Romania as EU entry points"
        ],
        duration: "4 weeks", difficulty: "Advanced"
      },
    ]
  },
  {
    phase: "MODULE 4",
    title: "Global Direct-to-Consumer Scale",
    targetDate: "Q4 2027",
    status: "PLANNING",
    lessons: [
      {
        id: "L4.1", module: "4", title: "Building a Global E-Commerce Presence",
        description: "Scale from regional to worldwide with proper infrastructure.",
        steps: [
          "Set up on Etsy / eBay for international visibility",
          "Implement multi-currency checkout with Stripe or PayPal",
          "Create English, Turkish, and Russian product descriptions",
          "Set up international shipping with tracking (DHL eCommerce, etc.)",
          "Build an email list for new product drop announcements"
        ],
        duration: "6 weeks", difficulty: "Advanced"
      },
    ]
  },
];

export default function RoadmapPage() {
  const [completedLessons, setCompletedLessons] = usePersistedState<string[]>("164b_completed_lessons", ["L1.1"]);
  const [expandedLesson, setExpandedLesson] = React.useState<string | null>(null);

  const toggleComplete = (id: string) => {
    setCompletedLessons((prev: string[]) =>
      prev.includes(id) ? prev.filter(l => l !== id) : [...prev, id]
    );
  };

  const totalLessons = expansionCourse.reduce((s, m) => s + m.lessons.length, 0);
  const completedCount = completedLessons.length;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);

  return (
    <div className="space-y-8 font-mono animate-fade-in pb-16">

      <header className="border-b border-zinc-800 pb-6">
        <div className="text-[10px] text-orange-500 font-bold tracking-widest uppercase mb-1">
          STEP-BY-STEP EXPANSION TUTORIAL
        </div>
        <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans">
          Global Expansion Guide
        </h1>
        <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">
          A practical course on scaling 164Baku from local Baku shop to worldwide commerce
        </p>
      </header>

      {/* Progress Overview */}
      <div className="bg-zinc-900 border border-zinc-800 p-5 rounded">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest">Course Progress</span>
          <span className="text-sm font-bold text-orange-400 font-mono">{completedCount} / {totalLessons} lessons ({progressPercent}%)</span>
        </div>
        <div className="w-full bg-zinc-950 h-3 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-orange-600 to-amber-500 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {/* Modules */}
      <div className="space-y-8">
        {expansionCourse.map((module) => {
          const moduleCompleted = module.lessons.filter(l => completedLessons.includes(l.id)).length;
          const moduleTotal = module.lessons.length;

          return (
            <div key={module.phase} className="space-y-4">
              
              {/* Module Header */}
              <div className={`flex items-center justify-between p-4 rounded border ${
                module.status === "ACTIVE" ? "bg-zinc-900 border-orange-500/40" :
                module.status === "UPCOMING" ? "bg-zinc-900/80 border-cyan-500/30" :
                "bg-zinc-950/60 border-zinc-800/60 opacity-70"
              }`}>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold tracking-widest ${
                    module.status === "ACTIVE" ? "bg-orange-950 text-orange-400 border border-orange-500/30" :
                    module.status === "UPCOMING" ? "bg-cyan-950 text-cyan-400 border border-cyan-500/20" :
                    "bg-zinc-900 text-zinc-500"
                  }`}>{module.phase}</span>
                  <div>
                    <h2 className="text-sm font-bold text-white uppercase tracking-wide font-sans">{module.title}</h2>
                    <span className="text-[10px] text-zinc-500">{module.targetDate} — {moduleCompleted}/{moduleTotal} complete</span>
                  </div>
                </div>
                <span className={`text-xs font-bold ${
                  module.status === "ACTIVE" ? "text-orange-400 animate-pulse" : "text-zinc-500"
                }`}>{module.status}</span>
              </div>

              {/* Lessons */}
              <div className="space-y-3 pl-4 border-l-2 border-zinc-800 ml-4">
                {module.lessons.map((lesson) => {
                  const isComplete = completedLessons.includes(lesson.id);
                  const isExpanded = expandedLesson === lesson.id;

                  return (
                    <div key={lesson.id} className={`bg-zinc-900 border rounded p-4 transition-all ${
                      isComplete ? "border-orange-500/20" : "border-zinc-800 hover:border-zinc-700"
                    }`}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start space-x-3 flex-1">
                          <button onClick={() => toggleComplete(lesson.id)}
                            className={`w-5 h-5 rounded border flex-shrink-0 flex items-center justify-center text-[10px] mt-0.5 transition-all ${
                              isComplete ? "bg-orange-500 border-orange-400 text-black" : "border-zinc-600 hover:border-zinc-400"
                            }`}>
                            {isComplete && "✓"}
                          </button>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                              <h3 className={`text-sm font-bold font-sans ${isComplete ? "text-zinc-400 line-through" : "text-white"}`}>
                                {lesson.title}
                              </h3>
                              <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold uppercase ${
                                lesson.difficulty === "Beginner" ? "bg-emerald-950 text-emerald-400" :
                                lesson.difficulty === "Intermediate" ? "bg-amber-950 text-amber-400" :
                                "bg-rose-950 text-rose-400"
                              }`}>{lesson.difficulty}</span>
                              <span className="text-[9px] text-zinc-600">⏱ {lesson.duration}</span>
                            </div>
                            <p className="text-[11px] text-zinc-500 mt-1">{lesson.description}</p>
                          </div>
                        </div>
                        <button onClick={() => setExpandedLesson(isExpanded ? null : lesson.id)}
                          className="text-zinc-500 hover:text-white text-xs px-2 py-1 bg-zinc-800 rounded">
                          {isExpanded ? "▲" : "▼"}
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="mt-4 pt-3 border-t border-zinc-800 animate-fade-in">
                          <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-2">Step-by-Step Checklist:</div>
                          <ol className="space-y-2">
                            {lesson.steps.map((step, idx) => (
                              <li key={idx} className="flex items-start space-x-2 text-xs text-zinc-300 font-sans">
                                <span className="text-orange-500 font-bold text-[10px] mt-0.5 flex-shrink-0">{idx + 1}.</span>
                                <span className="leading-relaxed">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
