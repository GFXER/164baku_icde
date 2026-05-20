"use client";

import React, { useState, useEffect } from 'react';
import MainChart from '@/components/terminal/MainChart';
import HealthIndicators from '@/components/terminal/HealthIndicators';
import EventFeed from '@/components/terminal/EventFeed';
import ControlPanel from '@/components/terminal/ControlPanel';
import XAIPanel from '@/components/terminal/XAIPanel';

// Simple hash for password comparison (not crypto-grade, but fine for thesis demo)
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return hash.toString(36);
}

const VALID_EMAIL = "ceo@164baku.com";
const VALID_HASH = simpleHash("abbas123");

export default function TerminalPage() {
  const [isAuth, setIsAuth] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Check if already authenticated this session
    const token = sessionStorage.getItem("164b_terminal_auth");
    if (token === VALID_HASH) {
      setIsAuth(true);
    }
    setChecking(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (email.toLowerCase().trim() === VALID_EMAIL && simpleHash(password) === VALID_HASH) {
      sessionStorage.setItem("164b_terminal_auth", VALID_HASH);
      setIsAuth(true);
    } else {
      setError("Invalid credentials. Access denied.");
    }
  };

  if (checking) {
    return <div className="flex h-screen bg-[#09090b] items-center justify-center text-zinc-500 font-mono text-sm">Verifying access...</div>;
  }

  if (!isAuth) {
    return (
      <div className="flex h-screen bg-[#09090b] items-center justify-center font-mono">
        <div className="w-full max-w-md p-8 bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl">
          <div className="text-center mb-8">
            <div className="text-4xl mb-3">🔒</div>
            <h1 className="text-xl font-extrabold text-white uppercase tracking-wider font-sans">Terminal Access</h1>
            <p className="text-[11px] text-zinc-500 mt-2 uppercase tracking-widest">Classified Intelligence Layer — Authentication Required</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1.5 font-bold">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ceo@164baku.com"
                className="w-full bg-zinc-950 border border-zinc-700 rounded p-3 text-sm text-white placeholder-zinc-600 focus:border-orange-500 focus:outline-none font-mono"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1.5 font-bold">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-950 border border-zinc-700 rounded p-3 text-sm text-white placeholder-zinc-600 focus:border-orange-500 focus:outline-none font-mono"
                required
              />
            </div>

            {error && (
              <div className="p-2 bg-rose-950 border border-rose-500/30 text-rose-400 text-[11px] font-bold rounded text-center uppercase tracking-wider">
                ⚠ {error}
              </div>
            )}

            <button type="submit" className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-black font-bold uppercase tracking-widest text-sm rounded transition-colors">
              🔓 Authenticate & Enter
            </button>
          </form>

          <div className="mt-6 text-center text-[9px] text-zinc-600 uppercase tracking-widest">
            164BAKU ICDE // SECURE TERMINAL v1.64
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#09090b] text-zinc-300 font-sans overflow-hidden selection:bg-orange-500/30">
      <ControlPanel />
      <div className="flex-1 flex flex-col p-4 space-y-4">
        <div className="flex space-x-4 h-[60%]">
          <div className="flex-1 flex flex-col"><MainChart /></div>
          <div className="w-80 flex-shrink-0"><HealthIndicators /></div>
        </div>
        <div className="flex-1 flex space-x-4 h-[40%]">
          <div className="flex-1 bg-zinc-950 border border-zinc-800 p-4 flex flex-col relative overflow-hidden group">
            <h3 className="text-xs font-bold tracking-widest uppercase text-white font-mono mb-4 z-10 relative">Regional Quick View</h3>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900 to-[#09090b] opacity-50" />
            <div className="absolute inset-0 opacity-20 transition-opacity duration-1000 group-hover:opacity-40"
                 style={{ backgroundImage: 'radial-gradient(circle, #f97316 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            <div className="relative z-10 flex-grow grid grid-cols-2 gap-4">
              <div className="bg-zinc-900/80 border border-zinc-800 p-3 flex flex-col justify-between">
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Top District</span>
                <span className="text-xl text-white font-bold tracking-tighter uppercase">Sabail (Baku)</span>
                <span className="text-xs text-emerald-500 font-mono">+12.3% this week</span>
              </div>
              <div className="bg-zinc-900/80 border border-zinc-800 p-3 flex flex-col justify-between">
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">⚠️ Declining</span>
                <span className="text-xl text-white font-bold tracking-tighter uppercase">Nizami (Baku)</span>
                <span className="text-xs text-rose-500 font-mono">-8.7% — needs attention</span>
              </div>
            </div>
          </div>
          <div className="w-1/4 min-w-[300px]"><XAIPanel /></div>
          <div className="w-1/4 min-w-[350px]"><EventFeed /></div>
        </div>
      </div>
    </div>
  );
}
