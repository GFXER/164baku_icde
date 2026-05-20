"use client";

import React, { useState, useEffect } from "react";
import { usePersistedState } from "@/hooks/usePersistedState";

interface Campaign {
  id: string;
  subject: string;
  body: string;
  recipientCount: number;
  sentAt: string;
  status: "SENT" | "DRAFT";
}

function generateEmail(name: string): string {
  const clean = name.toLowerCase()
    .replace(/ə/g, "a").replace(/ö/g, "o").replace(/ü/g, "u")
    .replace(/ş/g, "s").replace(/ç/g, "c").replace(/ğ/g, "g")
    .replace(/ı/g, "i").replace(/İ/g, "i").replace(/[^a-z ]/g, "")
    .trim().split(" ");
  if (clean.length >= 2) return `${clean[0]}.${clean[clean.length - 1]}@mail.com`;
  return `${clean[0] || "user"}@mail.com`;
}

export default function MarketingPage() {
  const [campaigns, setCampaigns] = usePersistedState<Campaign[]>("164b_campaigns", [
    { id: "C-001", subject: "New OZ MAE Rim Collection Drop! 🔥", body: "Hey! Our latest O.Z MAE 6-hole rims are now in stock. Limited batch — grab yours before they sell out.\n\nPriced at $8 per set.\n\n— 164Baku Team", recipientCount: 48, sentAt: "2026-05-10 14:30", status: "SENT" },
    { id: "C-002", subject: "WammShop Decal Restock — 30 New Designs", body: "Fresh drop: 30 new NFS-inspired decals by WammShop are live in our catalog.\n\nAll decals $5 per sheet.\n\nCheck them out!", recipientCount: 52, sentAt: "2026-05-08 11:00", status: "SENT" },
  ]);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [recipients, setRecipients] = useState<{ name: string; email: string }[]>([]);

  useEffect(() => {
    try {
      const customers = JSON.parse(localStorage.getItem("164b_customers") || "[]");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const list = customers.map((c: any) => ({
        name: c.name,
        email: generateEmail(c.name),
      }));
      setRecipients(list);
    } catch { /* silent */ }
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const handleSend = async () => {
    if (!subject.trim() || !body.trim()) return;
    setSending(true);

    // Simulate sending delay
    await new Promise(r => setTimeout(r, 2000));

    const campaign: Campaign = {
      id: `C-${Date.now().toString(36).toUpperCase()}`,
      subject: subject.trim(),
      body: body.trim(),
      recipientCount: recipients.length,
      sentAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      status: "SENT",
    };

    setCampaigns((prev: Campaign[]) => [campaign, ...prev]);
    setSubject("");
    setBody("");
    setSending(false);
    setShowPreview(false);
    showToast(`✅ Campaign sent to ${recipients.length} recipients`);
  };

  const handleCopyAll = () => {
    const emailList = recipients.map(r => r.email).join(", ");
    navigator.clipboard.writeText(emailList);
    showToast("📋 All email addresses copied to clipboard");
  };

  return (
    <div className="space-y-6 font-mono animate-fade-in pb-16">
      {toast && (
        <div className="fixed bottom-8 right-8 z-50 bg-orange-500 text-black px-4 py-3 font-bold uppercase tracking-wider text-xs shadow-2xl animate-fade-in flex items-center space-x-2 rounded">
          <span>{toast}</span>
        </div>
      )}

      <header className="border-b border-zinc-800 pb-6">
        <div className="text-[10px] text-orange-500 font-bold tracking-widest uppercase mb-1">MARKETING ENGINE</div>
        <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans">Email Marketing</h1>
        <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">Compose, preview, and send campaigns to your customer base</p>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded">
          <div className="text-[9px] text-zinc-500 uppercase">Total Recipients</div>
          <div className="text-2xl font-bold text-white mt-1">{recipients.length}</div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded">
          <div className="text-[9px] text-zinc-500 uppercase">Campaigns Sent</div>
          <div className="text-2xl font-bold text-orange-400 mt-1">{campaigns.filter(c => c.status === "SENT").length}</div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded">
          <div className="text-[9px] text-zinc-500 uppercase">Sender Address</div>
          <div className="text-sm font-bold text-white mt-1">ceo@164baku.com</div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded cursor-pointer hover:border-orange-500/40 transition-colors" onClick={handleCopyAll}>
          <div className="text-[9px] text-zinc-500 uppercase">Quick Action</div>
          <div className="text-sm font-bold text-orange-400 mt-1">📋 Copy All Emails</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Compose */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded space-y-4">
            <div className="text-xs font-bold text-orange-400 uppercase tracking-widest border-b border-zinc-800 pb-2">
              ✏️ Compose New Campaign
            </div>
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Subject Line</label>
              <input type="text" value={subject} onChange={e => setSubject(e.target.value)} placeholder="e.g. New Product Drop — Limited Edition Rims 🔥"
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-sm text-white placeholder-zinc-600 focus:border-orange-500 focus:outline-none font-sans" />
            </div>
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Email Body</label>
              <textarea value={body} onChange={e => setBody(e.target.value)} rows={8}
                placeholder="Write your email content here. Use plain text — it will be formatted automatically for delivery."
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-sm text-white placeholder-zinc-600 focus:border-orange-500 focus:outline-none font-sans resize-y" />
            </div>
            <div className="flex items-center space-x-3">
              <button onClick={() => setShowPreview(true)} disabled={!subject || !body}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs uppercase tracking-wider rounded transition-colors disabled:opacity-30">
                👁 Preview
              </button>
              <button onClick={handleSend} disabled={!subject || !body || sending}
                className="px-6 py-2 bg-orange-600 hover:bg-orange-500 text-black font-bold text-xs uppercase tracking-wider rounded transition-colors disabled:opacity-50 flex items-center space-x-2">
                <span>{sending ? "⏳ Sending..." : `📤 Send to ${recipients.length} recipients`}</span>
              </button>
            </div>
          </div>

          {/* Preview Modal */}
          {showPreview && (
            <div className="bg-zinc-900 border border-orange-500/30 p-6 rounded space-y-3 animate-fade-in">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">📧 Email Preview</span>
                <button onClick={() => setShowPreview(false)} className="text-zinc-500 hover:text-white text-xs">✕ Close</button>
              </div>
              <div className="bg-zinc-950 p-4 rounded border border-zinc-800 font-sans">
                <div className="text-[10px] text-zinc-500 mb-1">From: <span className="text-white">ceo@164baku.com</span></div>
                <div className="text-[10px] text-zinc-500 mb-1">To: <span className="text-white">{recipients.length} recipients</span></div>
                <div className="text-[10px] text-zinc-500 mb-3">Subject: <span className="text-white font-bold">{subject}</span></div>
                <div className="border-t border-zinc-800 pt-3 text-sm text-zinc-300 whitespace-pre-wrap leading-relaxed">{body}</div>
                <div className="mt-4 pt-3 border-t border-zinc-800 text-[10px] text-zinc-600">
                  — 164Baku Prototype & Commerce Labs | Baku, Azerbaijan
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Recipient List */}
        <div className="bg-zinc-900 border border-zinc-800 rounded overflow-hidden">
          <div className="p-4 bg-zinc-950 border-b border-zinc-800">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">📨 Recipients ({recipients.length})</h3>
          </div>
          <div className="max-h-[400px] overflow-y-auto p-3 space-y-1">
            {recipients.map((r, i) => (
              <div key={i} className="flex items-center justify-between text-[11px] py-1.5 px-2 hover:bg-zinc-800/30 rounded font-sans">
                <span className="text-zinc-300 truncate mr-2">{r.name}</span>
                <span className="text-zinc-500 text-[10px] font-mono truncate">{r.email}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campaign History */}
      <div className="bg-zinc-900 border border-zinc-800 rounded overflow-hidden">
        <div className="p-4 bg-zinc-950 border-b border-zinc-800">
          <h3 className="text-xs font-bold text-white uppercase tracking-widest">📊 Campaign History</h3>
        </div>
        <div className="divide-y divide-zinc-800/50">
          {campaigns.map(c => (
            <div key={c.id} className="p-4 hover:bg-zinc-800/20 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${c.status === "SENT" ? "bg-emerald-950 text-emerald-400" : "bg-zinc-800 text-zinc-400"}`}>
                    {c.status}
                  </span>
                  <span className="text-sm font-bold text-white font-sans">{c.subject}</span>
                </div>
                <div className="text-[10px] text-zinc-500 font-mono">{c.sentAt}</div>
              </div>
              <div className="mt-1 text-[11px] text-zinc-500 font-sans line-clamp-1">{c.body}</div>
              <div className="mt-1 text-[10px] text-zinc-600 font-mono">Sent to {c.recipientCount} recipients</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
