import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';

interface CommandHistoryProps {
  logs: LogEntry[];
}

export const CommandHistory: React.FC<CommandHistoryProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const getColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'CRITICAL': return 'text-[#ff003c]';
      case 'WARNING': return 'text-[#ffb000]';
      case 'SUCCESS': return 'text-[#00f0ff]';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="h-full border border-[#333] bg-[#050505] flex flex-col relative">
       <div className="bg-[#333] text-gray-300 px-2 py-1 text-xs font-bold uppercase border-b border-[#444]">
        Command History / System Events
      </div>
      <div className="flex-1 overflow-y-auto p-2 font-mono text-xs space-y-1">
        {logs.map((log) => (
          <div key={log.id} className="flex gap-2 hover:bg-[#111] p-0.5 group">
            <span className="text-gray-600 select-none">[{log.timestamp}]</span>
            <span className={`font-bold w-24 shrink-0 ${log.source === 'AI_SENTINEL' ? 'text-[#00f0ff]' : 'text-gray-400'}`}>
              {log.source} &gt;
            </span>
            <span className={`break-all ${getColor(log.type)} group-hover:text-white transition-colors`}>
              {log.message}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};
