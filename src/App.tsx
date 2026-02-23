import React, { useEffect } from 'react';
import { useSystemStore } from './store/useSystemStore';
import { NeonGauge } from './components/NeonGauge';
import { LogExorcist } from './components/LogExorcist';
import { CommandHistory } from './components/CommandHistory';
import { GaugeColor } from './types';

/**
 * ARCHITECT // VOID_WEAVER
 * SYSTEM // SENTINEL_CORE_INTERFACE
 * HARDWARE // APPLE_M2_SILICON_OPTIMIZED
 */

export const App: React.FC = () => {
  const { logs, metrics, addLog } = useSystemStore();

  useEffect(() => {
    console.log(
      "%c TECHNICAL WIZARD %c SYSTEM_SENTINEL ONLINE ",
      "background: #FF003C; color: #fff; font-weight: bold; padding: 4px;",
      "background: #E056FD; color: #000; font-weight: bold; padding: 4px;"
    );
  }, []);

  return (
    <div className="min-h-screen bg-black text-[#E5E5E5] font-mono p-4 md:p-8 flex flex-col gap-6 selection:bg-cyber-red selection:text-white">
      {/* SCANLINES OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[linear-gradient(rgba(18,18,18,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px]" />

      {/* HEADER NODE */}
      <header className="border-b border-[#FF003C] pb-6 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
            System<span className="text-[#FF003C]">Sentinel</span>
          </h1>
          <p className="text-[10px] text-gray-500 tracking-[0.4em] uppercase mt-2">
            Automated Intelligence Monitor // v2.2
          </p>
        </div>
        <div className="text-right hidden md:block text-[10px] text-[#E056FD] opacity-60 font-bold">
          [ NODE_UPLINK: ACTIVE ]<br />
          [ LATENCY: 12ms ]
        </div>
      </header>

      {/* METRICS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <NeonGauge label="CPU_LOAD" value={metrics.cpu} color={GaugeColor.RED} />
        <NeonGauge label="RAM_ALLOC" value={metrics.ram} color={GaugeColor.VIOLET} />
        <NeonGauge label="STORAGE" value={metrics.disk} color={GaugeColor.AMBER} />
        <NeonGauge label="NET_TRAFFIC" value={metrics.network} color={GaugeColor.CYAN} />
      </div>

      {/* MAIN EXECUTION AREA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0 relative z-10">
        {/* LOG ANALYZER (LHS) */}
        <div className="lg:col-span-5 flex flex-col group">
          <div className="text-[10px] font-black text-[#FF003C] mb-2 uppercase tracking-widest flex items-center gap-2">
            <div className="w-2 h-2 bg-[#FF003C] animate-pulse" />
            Neural_Log_Exorcist
          </div>
          <LogExorcist addLogEntry={(entry) => addLog(entry.source, entry.message, entry.type)} />
        </div>

        {/* COMMAND HISTORY (RHS) */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="text-[10px] font-black text-[#E056FD] mb-2 uppercase tracking-widest">
            System_Event_Log
          </div>
          <CommandHistory logs={logs} />
        </div>
      </div>

      {/* SIGNATURE */}
      <footer className="mt-auto flex justify-between items-center opacity-30 pt-4">
        <span className="text-[8px] uppercase tracking-widest">OS // VOID_CORE_v2.1</span>
        <span className="text-[10px] font-black tracking-tighter">ARCHITECT // VOID_WEAVER</span>
      </footer>
    </div>
  );
};

export default App;