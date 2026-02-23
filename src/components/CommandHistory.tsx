import React from 'react';
import { LogEntry } from '../types';

export const CommandHistory: React.FC<{ logs: LogEntry[] }> = ({ logs }) => {
  return (
    <div className="flex-1 border border-white/5 bg-[#050505] overflow-y-auto p-4 custom-scrollbar">
      <div className="flex flex-col gap-2">
        {logs.map((log) => (
          <div key={log.id} className="text-[11px] font-mono border-b border-white/5 pb-2">
            <span className="text-gray-600 mr-2">[{log.timestamp}]</span>
            <span className="text-[#E056FD] mr-2">{log.source} &gt;</span>
            <span className={log.type === 'CRITICAL' ? 'text-[#FF003C]' : 'text-gray-300'}>
              {log.message}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};