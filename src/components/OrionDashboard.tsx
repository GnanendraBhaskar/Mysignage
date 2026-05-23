import React, { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { motion } from 'motion/react';
import { Cpu, Server, Activity, Sliders, RefreshCw, AlertTriangle, LogOut, CheckCircle, Power, Sun, Clock, Terminal } from 'lucide-react';

interface OrionDashboardProps {
  onClose: () => void;
}

interface SignNode {
  id: string;
  name: string;
  type: string;
  brightness: number;
  status: 'Online' | 'Standby' | 'Maintenance';
  temp: number;
  power: number;
  playlist: string;
}

export default function OrionDashboard({ onClose }: OrionDashboardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('demo@signindustries.com.au');
  const [password, setPassword] = useState('••••••••••••');
  const [isLoading, setIsLoading] = useState(false);
  const [nodes, setNodes] = useState<SignNode[]>([
    { id: 'node-atrium', name: 'Main Lobby Atrium Wall', type: 'LED Display Matrix P1.5', brightness: 80, status: 'Online', temp: 34, power: 1.4, playlist: 'Corporate Showreel v4.2' },
    { id: 'node-pylon', name: 'East Highway Entrance Monument', type: 'Freestanding Monument P4.0', brightness: 95, status: 'Online', temp: 41, power: 2.8, playlist: 'Visitor Welcome Calendar' },
    { id: 'node-sky', name: 'Tower Penthouse Brand Crown', type: 'Roof Sky Lettering LED', brightness: 60, status: 'Online', temp: 28, power: 3.1, playlist: 'Evening Halo Pattern' }
  ]);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node-atrium');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    '[SYSTEM] Booting secure Orion Cloud+ v2.14...',
    '[CONNECTIVITY] Handshake verified with Brisbane Gateway',
    '[TELEMETRY] 3 active signage assets connected successfully'
  ]);
  const [ecoMode, setEcoMode] = useState(true);

  // Periodic random temperature fluctuation to indicate real-time telemetry activity
  useEffect(() => {
    if (!isAuthenticated) return;
    const interval = setInterval(() => {
      setNodes(prev => prev.map(node => {
        const deltaTemp = (Math.random() - 0.5) * 2;
        const deltaPower = (Math.random() - 0.5) * 0.15;
        return {
          ...node,
          temp: parseFloat(Math.min(55, Math.max(15, node.temp + deltaTemp)).toFixed(1)),
          power: parseFloat(Math.min(8, Math.max(0.1, node.power + deltaPower)).toFixed(2))
        };
      }));
    }, 4500);
    return () => clearInterval(interval);
  }, [isAuthenticated]);

  const addLog = (text: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setTerminalLogs(prev => [`[${timestamp}] ${text}`, ...prev.slice(0, 15)]);
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      setIsLoading(false);
      addLog('User admin@client.orion authenticated successfully.');
      addLog('Retrieved active system nodes for Corporate Sign Industries.');
    }, 1200);
  };

  const handleRunDiagnostics = () => {
    addLog('Initiating systemic thermal & load loopback checks...');
    setTimeout(() => {
      addLog('NodeAtrium: Voltage 240.2V, Meanwell Driver status Green.');
    }, 600);
    setTimeout(() => {
      addLog('NodePylon: Sensor response: Ambient 850lux, adjusting light...');
    }, 1200);
    setTimeout(() => {
      addLog('NodeSky: Skyline wind deflection metric calculated: 1.2mm (Nominal).');
      addLog('DIAGNOSTICS COMPLETE. Status code: 0x00 (Healthy).');
    }, 1800);
  };

  const selectedNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  const handleBrightnessChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setNodes(prev => prev.map(n => n.id === selectedNodeId ? { ...n, brightness: val } : n));
    if (val > 90) {
      addLog(`WARNING: Node "${selectedNode.name}" set to extreme luminosity. Increased power thermals.`);
    } else {
      addLog(`Adjusted brightness of "${selectedNode.name}" to ${val}%.`);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 py-12 px-4 sm:px-6 lg:px-8 font-sans" id="orion-dashboard-main-panel">
      <div className="mx-auto max-w-7xl">
        
        {/* Connection Header Bar */}
        <div className="mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-200 pb-6">
          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
              <span className="font-mono text-xs uppercase tracking-wider text-blue-600 font-bold">Secure Client Cloud Terminal</span>
            </div>
            <h1 className="font-display text-4xl font-black uppercase tracking-tight text-zinc-900 mt-1">Orion Cloud<span className="text-[#0066FF] font-sans">+</span></h1>
            <p className="text-xs text-zinc-500 font-sans">Remote asset telemetry & energy micro-diagnostics panel.</p>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="rounded-lg bg-white border border-zinc-250 px-4 py-2 text-xs font-mono font-medium tracking-wide text-zinc-650 hover:bg-zinc-100 hover:text-zinc-900 transition-all uppercase cursor-pointer shadow-sm"
            >
              Exit Terminal
            </button>
          </div>
        </div>

        {!isAuthenticated ? (
          <div className="absolute inset-0 bg-[#3c3c3c] flex flex-col justify-between" id="orion-portal-login-screen">
            {/* TOP BLACK BANNER BAR */}
            <div className="bg-[#131313] w-full h-14 min-h-[56px] flex flex-row items-center justify-between px-6 py-2 border-b border-black">
              {/* Logo Brand Title */}
              <div className="flex items-center gap-3">
                {/* Styled Pixelated Grid Icon representing CSI Logo */}
                <div className="grid grid-cols-4 gap-[2.5px] w-9 h-7 shrink-0">
                  <div className="bg-transparent"></div>
                  <div className="bg-transparent"></div>
                  <div className="bg-[#555555]"></div>
                  <div className="bg-[#555555]"></div>
                  
                  <div className="bg-transparent"></div>
                  <div className="bg-[#999999]"></div>
                  <div className="bg-white"></div>
                  <div className="bg-[#555555]"></div>
                  
                  <div className="bg-[#555555]"></div>
                  <div className="bg-white"></div>
                  <div className="bg-white"></div>
                  <div className="bg-transparent"></div>
                  
                  <div className="bg-[#555555]"></div>
                  <div className="bg-[#555555]"></div>
                  <div className="bg-transparent"></div>
                  <div className="bg-transparent"></div>
                </div>

                {/* Title */}
                <div className="text-left font-sans flex flex-col">
                  <span className="font-sans text-[13px] sm:text-[15px] font-extrabold uppercase tracking-wide text-zinc-350 leading-none">ORION</span>
                  <span className="font-sans text-[9px] sm:text-[10px] font-bold text-[#eb5b2c] tracking-tight mt-0.5 leading-none">CLOUD+</span>
                </div>

                {/* Muted support line */}
                <div className="hidden md:block text-[11px] text-[#7c7c7c]/90 pl-4 border-l border-zinc-800 ml-2">
                  For support, please call Corporate Sign Industries on 1300 762 764 (opt 3)
                </div>
              </div>

              {/* Exit portal button strictly matching layout theme */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={onClose}
                  className="bg-[#eb5b2c] hover:bg-[#d64a1d] text-white rounded px-4 py-1.5 font-sans text-xs font-bold tracking-wide transition-all uppercase cursor-pointer"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* ORANGE SEPARATOR BAR */}
            <div className="bg-[#eb5b2c] h-[18px] w-full shrink-0"></div>

            {/* MAIN BODY AREA (DARK GREY BACKGROUND) */}
            <div className="flex-1 bg-[#4a4a4a] flex flex-col items-center justify-center p-4">
              
              {/* Centered Login Panel */}
              <div className="w-full max-w-[400px] bg-white border border-[#eb5b2c] shadow-2xl relative overflow-hidden text-left rounded-sm">
                
                {/* Header style */}
                <div className="bg-[#eb5b2c] text-white font-sans text-xs sm:text-sm font-bold tracking-wide py-1.5 px-4 text-center border-b border-[#eb5b2c] uppercase">
                  Login
                </div>

                {/* Body of Login Panel */}
                <div className="p-6 space-y-5">
                  <p className="text-[11px] sm:text-xs text-zinc-650 font-sans tracking-wide">
                    Please enter your username and password below.
                  </p>

                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div className="space-y-3 font-sans">
                      {/* Username field */}
                      <div className="flex items-center gap-4">
                        <label className="w-[70px] shrink-0 text-right text-xs text-zinc-700 font-medium">
                          Username:
                        </label>
                        <input
                          type="text"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="flex-1 rounded-sm border border-zinc-300 bg-white px-2 py-1 text-xs text-zinc-800 focus:border-[#eb5b2c] focus:ring-1 focus:ring-[#eb5b2c]/20 focus:outline-none h-7"
                        />
                      </div>
                      
                      {/* Password field */}
                      <div className="flex items-center gap-4">
                        <label className="w-[70px] shrink-0 text-right text-xs text-zinc-700 font-medium">
                          Password:
                        </label>
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          className="flex-1 rounded-sm border border-zinc-300 bg-white px-2 py-1 text-xs text-zinc-800 focus:border-[#eb5b2c] focus:ring-1 focus:ring-[#eb5b2c]/20 focus:outline-none h-7"
                        />
                      </div>

                      {/* Checkbox and Submit alignment */}
                      <div className="flex items-center justify-between pt-2 pl-[86px]">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id="save-username-orion"
                            defaultChecked
                            className="rounded-sm border-zinc-300 text-[#eb5b2c] focus:ring-[#eb5b2c] h-3.5 w-3.5"
                          />
                          <label htmlFor="save-username-orion" className="text-[11px] text-zinc-500 font-normal select-none cursor-pointer">
                            Save username
                          </label>
                        </div>

                        <button
                          type="submit"
                          disabled={isLoading}
                          className="bg-[#ececec] hover:bg-[#e2e2e2] border border-zinc-400 text-zinc-800 text-[11px] font-sans px-3.5 py-1 rounded shadow-sm select-none cursor-pointer"
                        >
                          {isLoading ? (
                            <span className="flex items-center gap-1">
                              <RefreshCw className="h-3 w-3 animate-spin text-zinc-600" />
                              <span>...</span>
                            </span>
                          ) : (
                            <span>Login</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </form>

                  {/* Instant bypass panel */}
                  <div className="border-t border-zinc-150 pt-3 flex justify-between items-center text-[10px] text-zinc-400 font-mono">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAuthenticated(true);
                        addLog('Bypass verification sequence requested.');
                      }}
                      className="hover:text-[#eb5b2c] transition-colors uppercase font-bold tracking-wider cursor-pointer"
                    >
                      [ Instant Bypass ]
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="hover:text-zinc-600 transition-colors cursor-pointer underline"
                    >
                      Back to site
                    </button>
                  </div>
                </div>
                
              </div>
            </div>

            {/* FOOTER BAR */}
            <div className="bg-[#131313] py-2 text-center border-t border-black text-[#555555] text-[9px] font-mono shrink-0">
              Orion Cloud+ Control Center &copy; {new Date().getFullYear()} Corporate Sign Industries. All rights reserved.
            </div>
          </div>
        ) : (
          /* Main Authenticated Signage Panel */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left" id="orion-workspace-panel">
            
            {/* Left Hand: Signage devices selector list */}
            <div className="lg:col-span-1 space-y-6">
              
              <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-zinc-800 flex items-center gap-2">
                    <Server className="h-4 w-4 text-blue-600" />
                    Sign Nodes
                  </h3>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-600 border border-emerald-200">3 Connected</span>
                </div>

                <div className="space-y-3">
                  {nodes.map(node => (
                    <div
                      key={node.id}
                      onClick={() => {
                        setSelectedNodeId(node.id);
                        addLog(`Switched viewing target node context: ${node.name}`);
                      }}
                      className={`rounded-lg p-4 border transition-all cursor-pointer text-left ${selectedNodeId === node.id ? 'bg-blue-50/50 border-blue-600/40 shadow-sm' : 'bg-white border-zinc-200 hover:bg-zinc-50'}`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-zinc-900 block">{node.name}</span>
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                      </div>
                      <span className="text-[10px] text-zinc-500 font-mono block mb-2">{node.type}</span>
                      
                      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 font-bold">
                        <span>Luminosity: {node.brightness}%</span>
                        <span>Temp: {node.temp}°C</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Eco mode energy savings status widget */}
              <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-zinc-800 mb-3 flex items-center gap-2">
                  <Activity className="h-4 w-4 text-[#0066FF]" />
                  Eco-Energy Scheduler
                </h3>

                <div className="rounded-lg bg-zinc-50 p-4 border border-zinc-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-zinc-700 font-bold">Intelligent Dim-Down Scheduler</span>
                    <button
                      onClick={() => {
                        setEcoMode(!ecoMode);
                        addLog(ecoMode ? 'Eco energy dimming scheduler DISENGAGED.' : 'Eco energy dimming scheduler ENABLED.');
                      }}
                      className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${ecoMode ? 'bg-[#0066FF]' : 'bg-zinc-200'}`}
                    >
                      <span className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${ecoMode ? 'translate-x-4.5' : 'translate-x-0'}`}></span>
                    </button>
                  </div>
                  <p className="text-[10px] text-zinc-500 leading-relaxed mb-4">
                    Automatically scales back luminosity curves between 10:00 PM and 5:00 AM. Reduces municipal light pollution index and saves client electricity grid fees.
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
                    <div className="rounded bg-white border border-zinc-200 p-2.5">
                      <span className="text-[10px] text-zinc-400 block font-bold">POWER REDUCTION</span>
                      <span className="text-emerald-600 font-bold block mt-0.5">{ecoMode ? '45% Save' : '0% Off'}</span>
                    </div>
                    <div className="rounded bg-white border border-zinc-200 p-2.5">
                      <span className="text-[10px] text-zinc-400 block font-bold">HOURLY SAVINGS</span>
                      <span className="text-blue-600 font-bold block mt-0.5">{ecoMode ? '$1.85 / hr' : '$0.00'}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Middle: Active selected device parameters sliders */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-zinc-150 pb-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-blue-600 font-bold">Currently Calibrating Unit</span>
                    <h2 className="font-display text-xl font-bold uppercase tracking-tight text-zinc-900 mt-0.5">{selectedNode.name}</h2>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-mono font-bold text-emerald-600 border border-emerald-200 uppercase">
                      Operational
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-left">
                  <div className="rounded-lg bg-zinc-50 p-4 border border-zinc-200 flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-105 text-blue-600 border border-blue-200">
                      <Sun className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-400 font-mono uppercase block font-bold">LED Output</span>
                      <span className="text-lg font-bold text-zinc-900 block">{selectedNode.brightness}%</span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-zinc-50 p-4 border border-zinc-200 flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200">
                      <Activity className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-400 font-mono uppercase block font-bold">Node Temp</span>
                      <span className="text-lg font-bold text-zinc-850 block">{selectedNode.temp}°C</span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-zinc-50 p-4 border border-zinc-200 flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600 border border-amber-200">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-400 font-mono uppercase block font-bold">Power Load</span>
                      <span className="text-lg font-bold text-zinc-850 block">{selectedNode.power} kW</span>
                    </div>
                  </div>
                </div>

                {/* Brightness Adjustment Slider Bar */}
                <div className="rounded-xl bg-zinc-50 p-6 border border-zinc-200 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xs font-mono uppercase text-zinc-500 font-bold">PWM Luminance Duty Cycle</h4>
                    <span className="text-xs font-mono font-bold text-blue-600">{selectedNode.brightness} / 100 max</span>
                  </div>
                  
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={selectedNode.brightness}
                    onChange={handleBrightnessChange}
                    className="w-full h-1.5 rounded-lg bg-zinc-200 appearance-none cursor-pointer focus:outline-none accent-blue-600"
                  />

                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mt-2 font-bold">
                    <span>10% Minimum</span>
                    <span>50% Daylight Balanced</span>
                    <span>100% Full Sun Cast</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-zinc-50 p-5 border border-zinc-200 text-left">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase block font-bold">Active Content Playlist dispatch</span>
                    <span className="text-sm font-semibold text-zinc-800 mt-1 block font-display">{selectedNode.playlist}</span>
                    <span className="text-xs font-mono text-zinc-400 mt-1 block font-semibold">Scheduled via Campaign Planner</span>
                    
                    <button
                      onClick={() => {
                        addLog(`Content dispatch signal sent: Refreshing playlist on node "${selectedNode.name}"`);
                        const pl = selectedNode.id === 'node-sky' ? 'Evening Halo Pattern' : 'Daytime Promo Loops v6.0';
                        setNodes(prev => prev.map(n => n.id === selectedNodeId ? { ...n, playlist: pl } : n));
                      }}
                      className="mt-4 flex items-center justify-center gap-1.5 rounded bg-white border border-zinc-200 px-3 py-1.5 text-xs text-zinc-600 hover:text-blue-600 hover:bg-zinc-100 transition-all font-mono cursor-pointer shadow-sm"
                    >
                      <Clock className="h-3 w-3 text-blue-600" />
                      Dispatch Asset Refresh
                    </button>
                  </div>

                  <div className="rounded-xl bg-zinc-50 p-5 border border-zinc-200 flex flex-col justify-between text-left">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-400 uppercase block font-bold">Self-Diagnostic Loopback</span>
                      <p className="text-xs text-zinc-500 mt-1">Deploy an internal system ping sequence to verify node voltage levels and response.</p>
                    </div>

                    <button
                      onClick={handleRunDiagnostics}
                      className="mt-4 flex items-center justify-center gap-1.5 rounded bg-blue-50 border border-blue-200 px-3.5 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-600 hover:text-white transition-all font-mono cursor-pointer"
                    >
                      <Terminal className="h-3.5 w-3.5 animate-pulse" />
                      RUN DIAGNOSTICS CHAIN
                    </button>
                  </div>
                </div>

              </div>

              {/* Console log window (Styled deliberately black for professional contrast match) */}
              <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-5 font-mono shadow-inner">
                <div className="flex items-center justify-between mb-3 text-left">
                  <h4 className="text-xs uppercase tracking-wider text-zinc-400 flex items-center gap-2 font-bold select-none">
                    <Terminal className="h-4 w-4 text-blue-500 animate-pulse" />
                    Operational Trace Logs
                  </h4>
                  <button
                    onClick={() => {
                      setTerminalLogs([]);
                      addLog('Telemetry trace buffer cleared.');
                    }}
                    className="text-[10px] text-zinc-500 hover:text-zinc-300 font-sans cursor-pointer"
                  >
                    Clear Buffer
                  </button>
                </div>
                
                <div className="rounded-lg bg-[#0D0D0D] p-4 border border-zinc-900 text-[11px] leading-relaxed text-zinc-400 text-left h-36 overflow-y-auto space-y-1.5 font-mono">
                  {terminalLogs.length === 0 ? (
                    <span className="text-zinc-600 italic block">No active events logged yet.</span>
                  ) : (
                    terminalLogs.map((log, index) => (
                      <span key={index} className="block font-mono">
                        {log.includes('WARNING') ? (
                          <span className="text-amber-500">{log}</span>
                        ) : log.includes('COMPLETE') || log.includes('success') ? (
                          <span className="text-emerald-400">{log}</span>
                        ) : (
                          log
                        )}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Log out option */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    setIsAuthenticated(false);
                    setTerminalLogs([
                      '[SYSTEM] Secured logging token terminated.',
                      '[CONNECTIVITY] Safely disconnected from Gateway.'
                    ]);
                  }}
                  className="flex items-center gap-1.5 rounded-lg border border-red-200/60 px-4 py-2 text-xs font-mono font-semibold text-red-500 hover:bg-red-50 hover:text-red-600 transition-all uppercase cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Close Orion Session
                </button>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
