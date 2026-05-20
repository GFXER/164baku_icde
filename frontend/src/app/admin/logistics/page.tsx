"use client";

import React, { useState, useEffect } from "react";
import { usePersistedState } from "@/hooks/usePersistedState";

interface PrintJob {
  id: string;
  product: string;
  quantity: number;
  durationMs: number; // 4-6 hours in milliseconds
  startedAt: number | null; // Date.now() timestamp or null if queued
  resinMl: number;
  status: "QUEUED" | "PRINTING" | "COMPLETED" | "FAILED";
}

const DEFAULT_JOBS: PrintJob[] = [
  { id: "JOB-441", product: "TE37 Concave (Gold) x4", quantity: 4, durationMs: 4.5 * 3600000, startedAt: Date.now() - 2 * 3600000, resinMl: 14.2, status: "PRINTING" },
  { id: "JOB-442", product: "BBS RS Mesh Classic x4", quantity: 4, durationMs: 5.2 * 3600000, startedAt: null, resinMl: 16.5, status: "QUEUED" },
  { id: "JOB-438", product: "AMG Monoblock x4", quantity: 4, durationMs: 4.8 * 3600000, startedAt: Date.now() - 6 * 3600000, resinMl: 12.8, status: "COMPLETED" },
];

const PRODUCT_OPTIONS = [
  "TE37 Concave x4", "BBS RS Mesh x4", "AMG Monoblock x4", "Gold Drift Mesh x4",
  "Alpina Turbine x4", "Advan Tri-spoke x4", "5-Spoke Stealth x4", "Multi-Spoke Modern x4",
  "WammShop Decal Batch x10", "WammShop Decal Batch x20",
];

export default function LogisticsPage() {
  const [jobs, setJobs] = usePersistedState<PrintJob[]>("164b_print_queue", DEFAULT_JOBS);
  const [now, setNow] = useState(Date.now());
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState(PRODUCT_OPTIONS[0]);
  const [newQty, setNewQty] = useState(4);

  // Real-time clock — update every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 30000);
    setNow(Date.now());
    return () => clearInterval(interval);
  }, []);

  // Auto-complete jobs whose time has elapsed
  useEffect(() => {
    const updated = jobs.map(j => {
      if (j.status === "PRINTING" && j.startedAt) {
        const elapsed = now - j.startedAt;
        if (elapsed >= j.durationMs) {
          return { ...j, status: "COMPLETED" as const };
        }
      }
      return j;
    });
    const changed = updated.some((u, i) => u.status !== jobs[i].status);
    if (changed) setJobs(updated);
  }, [now, jobs, setJobs]);

  const getProgress = (job: PrintJob): number => {
    if (job.status === "COMPLETED") return 100;
    if (job.status === "QUEUED" || job.status === "FAILED" || !job.startedAt) return 0;
    const elapsed = now - job.startedAt;
    return Math.min(100, (elapsed / job.durationMs) * 100);
  };

  const getTimeRemaining = (job: PrintJob): string => {
    if (job.status === "COMPLETED") return "Done";
    if (job.status === "QUEUED" || !job.startedAt) return "Waiting";
    if (job.status === "FAILED") return "Failed";
    const remaining = Math.max(0, job.durationMs - (now - job.startedAt));
    const hrs = Math.floor(remaining / 3600000);
    const mins = Math.floor((remaining % 3600000) / 60000);
    if (remaining <= 0) return "Completing...";
    return `${hrs}h ${mins}m left`;
  };

  const formatDuration = (ms: number): string => {
    const hrs = (ms / 3600000).toFixed(1);
    return `${hrs}h`;
  };

  const handleStartPrint = (id: string) => {
    setJobs((prev: PrintJob[]) => prev.map(j => j.id === id ? { ...j, status: "PRINTING" as const, startedAt: Date.now() } : j));
  };

  const handleAddToQueue = (e: React.FormEvent) => {
    e.preventDefault();
    const durationHrs = 4 + Math.random() * 2; // 4-6 hours
    const resin = 8 + Math.random() * 12;
    const newJob: PrintJob = {
      id: `JOB-${Math.floor(450 + Math.random() * 50)}`,
      product: newProduct,
      quantity: newQty,
      durationMs: durationHrs * 3600000,
      startedAt: null,
      resinMl: Number(resin.toFixed(1)),
      status: "QUEUED",
    };
    setJobs((prev: PrintJob[]) => [...prev, newJob]);
    setShowAddForm(false);
  };

  const handleRemoveJob = (id: string) => {
    setJobs((prev: PrintJob[]) => prev.filter(j => j.id !== id));
  };

  const activeCount = jobs.filter(j => j.status === "PRINTING").length;
  const queuedCount = jobs.filter(j => j.status === "QUEUED").length;
  const completedCount = jobs.filter(j => j.status === "COMPLETED").length;

  return (
    <div className="space-y-6 font-mono animate-fade-in pb-16">

      <header className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <div className="text-[10px] text-cyan-500 font-bold tracking-widest uppercase mb-1">
            3D PRINT MANAGEMENT
          </div>
          <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans">
            Production Queue
          </h1>
          <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">
            Manage active prints — each job takes 4-6 hours and tracks against your PC clock
          </p>
        </div>
        <button onClick={() => setShowAddForm(!showAddForm)}
          className={`px-4 py-2 font-bold text-xs uppercase tracking-wider rounded transition-colors ${showAddForm ? "bg-zinc-800 text-white" : "bg-cyan-600 hover:bg-cyan-500 text-black"}`}>
          {showAddForm ? "✕ Cancel" : "+ Add to Queue"}
        </button>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 text-sm">🖨️</div>
          <div><div className="text-[9px] text-zinc-500 uppercase">Printing Now</div><div className="text-xl font-bold text-amber-400">{activeCount}</div></div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 text-sm">⏳</div>
          <div><div className="text-[9px] text-zinc-500 uppercase">Queued</div><div className="text-xl font-bold text-zinc-300">{queuedCount}</div></div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-sm">✅</div>
          <div><div className="text-[9px] text-zinc-500 uppercase">Completed</div><div className="text-xl font-bold text-emerald-400">{completedCount}</div></div>
        </div>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <form onSubmit={handleAddToQueue} className="bg-zinc-900 border border-cyan-500/30 p-4 rounded space-y-3 animate-fade-in">
          <div className="text-xs font-bold text-white uppercase tracking-widest mb-2">New Print Job</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <select value={newProduct} onChange={e => setNewProduct(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-cyan-500 focus:outline-none">
              {PRODUCT_OPTIONS.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <input type="number" min="1" max="20" value={newQty} onChange={e => setNewQty(Number(e.target.value))}
              className="bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-cyan-500 focus:outline-none" placeholder="Quantity" />
            <button type="submit" className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-black font-bold text-xs uppercase rounded tracking-wider">
              Add to Queue
            </button>
          </div>
          <div className="text-[10px] text-zinc-500">Duration: 4-6 hours (randomized). Timer starts when you click "Start Print".</div>
        </form>
      )}

      {/* Job List */}
      <div className="space-y-3">
        {jobs.map(job => {
          const progress = getProgress(job);
          const timeLeft = getTimeRemaining(job);

          return (
            <div key={job.id} className={`bg-zinc-900 border rounded p-4 transition-all ${
              job.status === "PRINTING" ? "border-amber-500/30" : job.status === "COMPLETED" ? "border-emerald-500/20" : "border-zinc-800"
            }`}>
              <div className="flex flex-col md:flex-row justify-between gap-3">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center space-x-3 flex-wrap gap-y-1">
                    <span className="font-bold text-white text-sm font-mono">{job.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                      job.status === "PRINTING" ? "bg-amber-950 text-amber-400 border border-amber-500/30 animate-pulse" :
                      job.status === "COMPLETED" ? "bg-emerald-950 text-emerald-400 border border-emerald-500/30" :
                      job.status === "FAILED" ? "bg-rose-950 text-rose-400 border border-rose-500/30" :
                      "bg-zinc-800 text-zinc-400 border border-zinc-700"
                    }`}>{job.status}</span>
                  </div>
                  <div className="text-sm font-bold text-white font-sans">{job.product}</div>
                  <div className="flex items-center space-x-4 text-[11px] text-zinc-500 font-mono">
                    <span>Qty: {job.quantity}</span>
                    <span>Resin: {job.resinMl}ml</span>
                    <span>Duration: {formatDuration(job.durationMs)}</span>
                    <span className={`font-bold ${job.status === "PRINTING" ? "text-amber-400" : job.status === "COMPLETED" ? "text-emerald-400" : "text-zinc-500"}`}>
                      {timeLeft}
                    </span>
                  </div>

                  {/* Progress bar */}
                  {(job.status === "PRINTING" || job.status === "COMPLETED") && (
                    <div className="w-full bg-zinc-950 h-2.5 rounded-full overflow-hidden mt-1">
                      <div className="h-full rounded-full transition-all duration-1000" style={{
                        width: `${progress}%`,
                        backgroundColor: job.status === "COMPLETED" ? "#10b981" : "#f59e0b",
                      }} />
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-2 flex-shrink-0">
                  {job.status === "QUEUED" && (
                    <button onClick={() => handleStartPrint(job.id)}
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-black font-bold text-xs uppercase tracking-wider rounded transition-colors">
                      ▶ Start Print
                    </button>
                  )}
                  {(job.status === "QUEUED" || job.status === "COMPLETED" || job.status === "FAILED") && (
                    <button onClick={() => handleRemoveJob(job.id)}
                      className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-500 hover:text-zinc-300 font-bold text-xs uppercase tracking-wider rounded transition-colors">
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {jobs.length === 0 && (
          <div className="p-8 text-center text-zinc-600 text-sm">No print jobs. Click "+ Add to Queue" to start.</div>
        )}
      </div>

      <div className="p-3 bg-zinc-950 rounded border border-zinc-800 text-[10px] text-zinc-500 font-mono text-center">
        ⏱️ Timer updates every 30 seconds based on your PC system clock. Jobs persist across page refreshes.
      </div>
    </div>
  );
}
