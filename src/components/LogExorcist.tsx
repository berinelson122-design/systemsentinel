import React, { useState } from 'react';
import { exorciseLog } from '../services/geminiService';
import { LogAnalysisResponse, LogEntry } from '../types';

interface LogExorcistProps {
  addLogEntry: (entry: Omit<LogEntry, 'id' | 'timestamp'>) => void;
}

export const LogExorcist: React.FC<LogExorcistProps> = ({ addLogEntry }) => {
  const [inputLog, setInputLog] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LogAnalysisResponse | null>(null);

  const handleExorcise = async () => {
    if (!inputLog.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const analysis = await exorciseLog(inputLog);
      setResult(analysis);

      addLogEntry({ source: 'AI_SENTINEL', message: `Threat ID: ${analysis.analysis.substring(0, 30)}...`, type: 'WARNING' });
    } catch (err) {
      addLogEntry({ source: 'SYSTEM', message: 'Uplink to Sentinel Core failed.', type: 'CRITICAL' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full border border-[#ff003c] bg-[#080808] p-4">
      <textarea
        value={inputLog}
        onChange={(e) => setInputLog(e.target.value)}
        className="flex-1 w-full bg-[#111] border border-[#333] text-[#00f0ff] p-3 text-xs focus:outline-none font-mono"
        placeholder="PASTE CORRUPTED LOG..."
      />

      {result && (
        <div className="mt-4 p-3 bg-[#111] border-l-2 border-[#E056FD]">
          <p className="text-gray-400 text-[10px] uppercase mb-2">{result.analysis}</p>
          <code className="text-cyber-red text-sm block bg-black p-2">{result.solution}</code>
        </div>
      )}

      <button onClick={handleExorcise} className="w-full py-3 bg-[#ff003c] text-black font-bold uppercase mt-4">
        {loading ? 'PROCESSING...' : 'EXORCISE_ERROR'}
      </button>
    </div>
  );
};