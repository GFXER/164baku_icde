"use client";

import React, { useState } from 'react';

interface ShipmentTrace {
  id: string;
  waybill: string;
  origin: string;
  description: string;
  status: 'CLEARED' | 'INSPECTION' | 'IN_FLIGHT';
  flightCode: string;
  lastUpdate: string;
  eta: string;
  timeline: Array<{ stage: string; time: string; done: boolean }>;
}

const mockShipments: ShipmentTrace[] = [
  {
    id: '1',
    waybill: 'AZ-SC-994812',
    origin: 'Shenzhen Hub (CN)',
    description: 'High-Tensile SLA Photopolymer Resin Vats (40kg)',
    status: 'CLEARED',
    flightCode: 'CZ-6021 (Air Cargo)',
    lastUpdate: 'Landed at GYD (Heydar Aliyev Int. Airport)',
    eta: 'Today, 18:30 AZT',
    timeline: [
      { stage: 'Manifest Dispatched by Factory Hub', time: 'May 11, 04:00', done: true },
      { stage: 'Export Border Crossing & Loading', time: 'May 12, 11:30', done: true },
      { stage: 'Airborne Flight CZ-6021 En Route to Baku', time: 'May 12, 22:15', done: true },
      { stage: 'Smart Customs AZ Import Declaration Logged', time: 'May 13, 09:00', done: true },
      { stage: 'Terminal Duty Clearance Granted', time: 'May 13, 14:10', done: true },
    ],
  },
  {
    id: '2',
    waybill: 'AZ-SC-883410',
    origin: 'Kuala Lumpur Hub (MY)',
    description: 'Precision Micro-Drill Bits & Waterslide Master Sheets',
    status: 'INSPECTION',
    flightCode: 'TK-332 (Connected via IST)',
    lastUpdate: 'Baku Cargo Terminal Checkpoint #4',
    eta: 'Tomorrow, 12:00 AZT',
    timeline: [
      { stage: 'Consignment Registered at KL Gateway', time: 'May 10, 16:00', done: true },
      { stage: 'Transit Hold at Istanbul Airport Checkpoint', time: 'May 12, 08:20', done: true },
      { stage: 'Arrived at Baku Import Zone', time: 'May 13, 05:45', done: true },
      { stage: 'Biometric Smart Customs Hold // X-Ray Scan', time: 'In Progress', done: false },
      { stage: 'Release to 164Baku Dedicated Delivery Van', time: 'Pending', done: false },
    ],
  },
];

export default function CustomsPage() {
  const [pinCode, setPinCode] = useState<string>('5A8B9C2');
  const [dob, setDob] = useState<string>('1998-05-13');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!pinCode || pinCode.length < 5) {
      setAuthError('Please enter a valid 7-character ID Card PIN/FIN Code');
      return;
    }

    if (!dob) {
      setAuthError('Please provide Date of Birth verification');
      return;
    }

    setIsVerifying(true);

    // Simulate encrypted e-government handshake verification
    setTimeout(() => {
      setIsVerifying(false);
      setIsAuthenticated(true);
    }, 1200);
  };

  const handleDisconnect = () => {
    setIsAuthenticated(false);
    setPinCode('');
  };

  return (
    <div className="space-y-8 font-mono animate-fade-in">
      
      {/* Official Government Portal Imitation Header */}
      <header className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <div className="text-[10px] text-purple-400 font-bold tracking-widest uppercase mb-1 flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-purple-500 inline-block animate-pulse" />
            <span>AZERBAIJAN STATE CUSTOMS COMMITTEE INTEGRATION</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans flex items-center space-x-3">
            <span>Smart Customs Gov Portal</span>
            <span className="text-[9px] bg-purple-950 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded font-mono">
              SECURE_LINK
            </span>
          </h1>
          <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">
            Streamlined API Bridge for Live Cargo Import Tracking & Waybill Tracing
          </p>
        </div>

        {isAuthenticated && (
          <button
            onClick={handleDisconnect}
            className="px-3 py-1.5 bg-zinc-950 hover:bg-zinc-900 text-zinc-500 hover:text-white border border-zinc-800 rounded text-xs tracking-wider uppercase transition-colors"
          >
            Disconnect Link
          </button>
        )}
      </header>

      {/* Authentication Frame if not linked */}
      {!isAuthenticated ? (
        <div className="max-w-xl mx-auto bg-zinc-900 border border-zinc-800 rounded-lg p-8 shadow-2xl space-y-6 relative overflow-hidden mt-12">
          
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600 to-cyan-500" />
          
          <div className="text-center space-y-2">
            <div className="text-2xl font-sans">🇦🇿</div>
            <h2 className="text-lg font-bold text-white uppercase tracking-wider font-sans">
              Link Your Smart Customs Profile
            </h2>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-md mx-auto">
              Insert your national identification card PIN/FIN code and verified Date of Birth to unmask secure clearance routing logs.
            </p>
          </div>

          {authError && (
            <div className="p-3 bg-rose-950/40 border border-rose-500/40 text-rose-400 text-xs rounded text-center animate-shake">
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthenticate} className="space-y-4 pt-2">
            <div>
              <label className="block text-xs text-zinc-400 uppercase tracking-widest mb-1 font-bold flex justify-between">
                <span>ID Card PIN / FIN Code</span>
                <span className="text-[9px] text-zinc-600 lowercase font-normal">7 characters</span>
              </label>
              <input
                type="text"
                maxLength={7}
                placeholder="e.g. 5A8B9C2"
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.toUpperCase())}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-sm text-white tracking-widest font-bold uppercase focus:border-purple-500 focus:outline-none text-center"
                required
              />
              <span className="text-[9px] text-zinc-600 block mt-1 text-center">
                Located on the back bottom-right of your Republic of Azerbaijan ID card.
              </span>
            </div>

            <div>
              <label className="block text-xs text-zinc-400 uppercase tracking-widest mb-1 font-bold text-center sm:text-left">
                Date of Birth
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-sm text-zinc-300 focus:border-purple-500 focus:outline-none text-center"
                required
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isVerifying}
                className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold uppercase tracking-widest text-xs rounded transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                {isVerifying ? (
                  <>
                    <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Verifying Handshake...</span>
                  </>
                ) : (
                  <span>Authenticate Profile Telemetry</span>
                )}
              </button>
            </div>
          </form>

          <div className="pt-2 border-t border-zinc-800/60 text-center text-[10px] text-zinc-600">
            SECURE REST_API INTEGRATION WITH E-CUSTOMS.GOV.AZ BRIDGE
          </div>

        </div>
      ) : (
        /* Authenticated View: Full Tracing Hub */
        <div className="space-y-8 animate-fade-in">
          
          {/* Identity Link Banner */}
          <div className="p-4 bg-purple-950/30 border border-purple-500/30 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-black font-black text-xs">
                ✔
              </div>
              <div>
                <div className="text-[10px] text-purple-400 uppercase tracking-widest">Linked Identity Record</div>
                <div className="text-xs font-bold text-white font-sans">
                  PIN/FIN: <span className="font-mono tracking-widest underline">{pinCode}</span> // VERIFIED AZ_CITIZEN
                </div>
              </div>
            </div>

            <div className="text-[10px] text-zinc-500 font-mono text-left sm:text-right">
              DOB: {dob} <br />
              CLEARANCE AUTHORITY: ACTIVE
            </div>
          </div>

          {/* Active Tracing Streams Title */}
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-widest border-b border-zinc-800 pb-2">
              📦 Real-time Custom Clearance Hub Logs
            </h2>
          </div>

          {/* Render linked shipments */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockShipments.map((shipment) => (
              <div key={shipment.id} className="bg-zinc-900 border border-zinc-800 rounded p-6 space-y-4 flex flex-col justify-between relative overflow-hidden shadow-md">
                
                {/* Border colored by status */}
                <div className={`absolute top-0 left-0 w-full h-1 ${
                  shipment.status === 'CLEARED' ? 'bg-emerald-500' : 'bg-amber-500'
                }`} />

                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">{shipment.origin}</span>
                      <h3 className="text-sm font-bold text-white font-sans mt-0.5">{shipment.description}</h3>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold tracking-wider font-mono ${
                      shipment.status === 'CLEARED' 
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' 
                        : 'bg-amber-950 text-amber-400 border border-amber-500/30 animate-pulse'
                    }`}>
                      {shipment.status}
                    </span>
                  </div>

                  {/* Waybill info */}
                  <div className="grid grid-cols-2 gap-2 p-2 bg-zinc-950 rounded border border-zinc-800 text-[11px]">
                    <div>
                      <span className="text-[9px] text-zinc-600 block uppercase">Waybill Record</span>
                      <span className="text-zinc-300 font-bold font-mono">{shipment.waybill}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-zinc-600 block uppercase">Transit Carrier</span>
                      <span className="text-cyan-400 font-mono">{shipment.flightCode}</span>
                    </div>
                  </div>

                  {/* Timeline Stages array */}
                  <div className="pt-2 space-y-2">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                      Customs Traversal Trace
                    </span>

                    <div className="space-y-1.5 pl-1 border-l-2 border-zinc-800 font-sans text-xs">
                      {shipment.timeline.map((item, idx) => (
                        <div key={idx} className="relative pl-4 flex items-start justify-between">
                          {/* Bullet node */}
                          <span className={`absolute -left-[5px] top-1 w-2 h-2 rounded-full ${
                            item.done ? 'bg-purple-500 ring-2 ring-purple-950' : 'bg-zinc-700'
                          }`} />
                          <span className={`text-[11px] ${item.done ? 'text-zinc-300 font-medium' : 'text-zinc-600'}`}>
                            {item.stage}
                          </span>
                          <span className="text-[9px] font-mono text-zinc-500 flex-shrink-0 ml-2">
                            {item.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer status summary */}
                <div className="pt-3 border-t border-zinc-800/80 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                  <span>STATUS: {shipment.lastUpdate}</span>
                  <span className="text-white font-bold">ETA: {shipment.eta}</span>
                </div>

              </div>
            ))}
          </div>

          {/* Explanatory footer loop closing note */}
          <div className="p-4 bg-zinc-950 rounded border border-zinc-800 text-xs text-zinc-400 text-center font-sans">
            🛡️ <strong>Automated Logistics Injection Link</strong>: Cleared shipments are automatically mapped into the active raw resin inventory vats inside the <a href="/admin/products" className="text-purple-400 hover:underline font-bold">Catalog Loop</a> upon local physical courier verification.
          </div>

        </div>
      )}

    </div>
  );
}
