import { useState, useEffect, useRef } from 'react';
import { SystemMetrics, LogEntry } from '../types';

export const useSystemMetrics = (addLog: (source: string, message: string, type: any) => void) => {
  const [metrics, setMetrics] = useState<SystemMetrics>({
    cpu: 10,
    ram: 20,
    disk: 5,
    temp: 40,
    network: 5
  });

  const timeRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      timeRef.current += 1;

      setMetrics(prev => {
        const jitter = () => (Math.random() - 0.5) * 5;
        const isSpike = timeRef.current % 10 === 0;

        const newCpu = Math.max(0, Math.min(100, prev.cpu + jitter() + (isSpike ? 20 : 0)));

        // ALERT LOGIC
        if (newCpu > 85 && prev.cpu <= 85) {
          addLog('KERNEL', 'CPU_THERMAL_WARNING: Spike detected.', 'WARNING');
        }

        return {
          cpu: newCpu,
          ram: Math.max(10, Math.min(100, prev.ram + jitter())),
          disk: Math.max(5, Math.min(100, prev.disk + jitter() * 0.1)),
          temp: 35 + (newCpu / 3),
          network: Math.floor(Math.random() * 100)
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [addLog]);

  return metrics;
};