import { create } from 'zustand';
import { LogEntry, SystemMetrics, LogType } from '../types';

interface SystemState {
  logs: LogEntry[];
  metrics: SystemMetrics;
  addLog: (source: string, message: string, type: LogType) => void;
  updateMetrics: (newMetrics: SystemMetrics) => void;
}

export const useSystemStore = create<SystemState>((set) => ({
  logs: [{
    id: 'init',
    timestamp: new Date().toLocaleTimeString(),
    source: 'KERNEL',
    message: 'SystemSentinel Core v2.1 Initialized.',
    type: 'SUCCESS'
  }],
  metrics: { cpu: 0, ram: 10, disk: 5, temp: 32, network: 5 },
  addLog: (source, message, type) => set((state) => ({
    logs: [
      {
        id: Math.random().toString(36).substring(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        source,
        message,
        type
      },
      ...state.logs
    ].slice(0, 50)
  })),
  updateMetrics: (metrics) => set({ metrics }),
}));