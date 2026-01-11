import React, { useState, useEffect } from 'react';
import { useSystemMetrics } from './hooks/useSystemMetrics';
import { NeonGauge } from './components/NeonGauge';
import { LogExorcist } from './components/LogExorcist';
import { CommandHistory } from './components/CommandHistory';
import { GaugeColor, LogEntry } from './types';

const App: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // Helper to add logs with auto-timestamp/ID
  const addLog = (entry: Omit<LogEntry, 'id' | 'timestamp'>) => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
      ...entry
    };
    setLogs(prev => [...prev.slice(-49), newLog]); // Keep last 50
  };

  const metrics = useSystemMetrics(addLog);

  // Initial boot sequence log
  useEffect(() => {
    addLog({ source: 'SYSTEM', message: 'SystemSentinel Core initialized.', type: 'SUCCESS' });
    addLog({ source: 'SYSTEM', message: 'Connecting to neural net...', type: 'INFO' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Header */}
      <header className="flex justify-between items-end border-b-2 border-[#ff003c] pb-4 mb-2">
        <div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white neon-text-red">
            System<span className="text-[#ff003c]">Sentinel</span>
          </h1>
          <p className="text-[#ffb000] text-xs md:text-sm tracking-[0.3em] mt-1 uppercase">
            Resource Monitor // Protocol: Active
          </p>
        </div>
        <div className="text-right hidden md:block">
           <div className="text-xs text-gray-500 uppercase">Uptime</div>
           <div className="text-xl text-[#00f0ff] font-mono">
             {Math.floor(performance.now() / 1000)}s
           </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-1">
        
        {/* Resource Gauges (Top Row on Mobile, Left/Top on Desktop) */}
        <div className="md:col-span-12 lg:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <NeonGauge value={metrics.cpu} label="CPU Load" color={GaugeColor.RED} />
          <NeonGauge value={metrics.ram} label="RAM Usage" color={GaugeColor.AMBER} />
          <NeonGauge value={metrics.disk} label="Disk I/O" color={GaugeColor.BLUE} />
          
          {/* Text Metrics Box */}
          <div className="border border-[#222] bg-[#0a0a0a] p-4 flex flex-col justify-center space-y-2">
             <div className="flex justify-between items-center text-xs">
               <span className="text-gray-500">NET_IN</span>
               <span className="text-[#00f0ff]">{metrics.networkIn} Mbps</span>
             </div>
             <div className="w-full bg-[#333] h-1"><div className="bg-[#00f0ff] h-1" style={{width: `${Math.min(100, metrics.networkIn)}%`}}></div></div>
             
             <div className="flex justify-between items-center text-xs">
               <span className="text-gray-500">NET_OUT</span>
               <span className="text-[#ffb000]">{metrics.networkOut} Mbps</span>
             </div>
             <div className="w-full bg-[#333] h-1"><div className="bg-[#ffb000] h-1" style={{width: `${Math.min(100, metrics.networkOut)}%`}}></div></div>

             <div className="flex justify-between items-center text-xs mt-2">
               <span className="text-gray-500">CORE_TEMP</span>
               <span className={metrics.temperature > 80 ? "text-[#ff003c] animate-pulse" : "text-gray-300"}>{Math.round(metrics.temperature)}°C</span>
             </div>
          </div>
        </div>

        {/* AI Log Exorcist (Left Column) */}
        <div className="md:col-span-6 lg:col-span-5 h-[500px]">
          <LogExorcist addLogEntry={addLog} />
        </div>

        {/* Command History (Right Column) */}
        <div className="md:col-span-6 lg:col-span-7 h-[500px]">
          <CommandHistory logs={logs} />
        </div>

      </div>

      {/* Footer Decoration */}
      <footer className="mt-auto border-t border-[#333] pt-4 flex justify-between text-[10px] text-gray-600 uppercase">
        <span>System ID: #88X-GAMMA</span>
        <span>Secured by Gemini AI</span>
      </footer>
    </div>
  );
};

export default App;
