import { useState, useEffect, useRef } from 'react';
import { SystemMetrics, LogEntry } from '../types';

export const useSystemMetrics = (addLog: (entry: Omit<LogEntry, 'id' | 'timestamp'>) => void) => {
  const [metrics, setMetrics] = useState<SystemMetrics>({
    cpu: 10,
    ram: 20,
    disk: 5,
    networkIn: 0,
    networkOut: 0,
    temperature: 40
  });

  const timeRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      timeRef.current += 1;
      
      setMetrics(prev => {
        // Generate pseudo-random realistic movement
        // We use Math.sin to create waves, plus random noise for jitter
        const jitter = () => (Math.random() - 0.5) * 10;
        
        // Simulate a spike every 10 ticks
        const isSpike = timeRef.current % 10 === 0;
        const spikeVal = isSpike ? 40 : 0;

        const newCpu = Math.max(0, Math.min(100, prev.cpu + jitter() + (isSpike ? 30 : 0)));
        const newRam = Math.max(10, Math.min(100, prev.ram + jitter() * 0.5 + (isSpike ? 10 : 0)));
        const newDisk = Math.max(5, Math.min(100, prev.disk + jitter() * 0.1));
        
        // Randomly log system events based on thresholds
        if (newCpu > 80 && prev.cpu <= 80) {
            addLog({ source: 'SYSTEM', message: 'CPU Usage Critical Spike detected.', type: 'WARNING' });
        }
        if (newRam > 90 && prev.ram <= 90) {
             addLog({ source: 'SYSTEM', message: 'Memory overflow imminent.', type: 'CRITICAL' });
        }

        return {
          cpu: newCpu,
          ram: newRam,
          disk: newDisk,
          networkIn: Math.floor(Math.random() * 100),
          networkOut: Math.floor(Math.random() * 50),
          temperature: 40 + (newCpu / 3) // Temp roughly correlates to CPU
        };
      });
    }, 2000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return metrics;
};
