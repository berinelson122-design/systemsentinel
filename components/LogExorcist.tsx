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
    
    // Add user action to history
    addLogEntry({
      source: 'USER',
      message: 'Initiating protocol: LOG_EXORCISM...',
      type: 'INFO'
    });

    try {
      const analysis = await exorciseLog(inputLog);
      setResult(analysis);
      
      // Log success
      addLogEntry({
        source: 'AI_SENTINEL',
        message: `Threat identified: ${analysis.errorDescription}`,
        type: 'WARNING'
      });
      addLogEntry({
        source: 'AI_SENTINEL',
        message: `Counter-measure generated (Confidence: ${analysis.confidence}%)`,
        type: 'SUCCESS'
      });

    } catch (err) {
      addLogEntry({
        source: 'SYSTEM',
        message: 'Connection to Sentinel Core failed.',
        type: 'CRITICAL'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full border border-[#ff003c] bg-[#080808] relative overflow-hidden">
      {/* Header */}
      <div className="bg-[#ff003c] text-black px-2 py-1 text-xs font-bold uppercase flex justify-between items-center">
        <span>Log Exorcist v9.0</span>
        <span className="animate-pulse">● LIVE</span>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-4">
        <textarea
          value={inputLog}
          onChange={(e) => setInputLog(e.target.value)}
          placeholder="PASTE CORRUPTED TERMINAL LOG HERE..."
          className="flex-1 w-full bg-[#111] border border-[#333] text-[#00f0ff] p-3 text-xs focus:outline-none focus:border-[#ff003c] resize-none font-mono placeholder-gray-700"
          spellCheck={false}
        />

        {result && (
          <div className="bg-[#1a1111] border-l-2 border-[#ffb000] p-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <h4 className="text-[#ffb000] text-xs font-bold mb-1 uppercase">Analysis:</h4>
            <p className="text-gray-400 text-xs mb-3">{result.errorDescription}</p>
            
            <h4 className="text-[#ff003c] text-xs font-bold mb-1 uppercase">Suggested Fix:</h4>
            <div className="flex bg-black border border-[#333]">
              <code className="flex-1 p-2 text-[#ff003c] text-sm break-all">
                {result.fixCommand}
              </code>
              <button 
                onClick={() => {
                    navigator.clipboard.writeText(result.fixCommand);
                    addLogEntry({ source: 'SYSTEM', message: 'Command copied to clipboard.', type: 'INFO'});
                }}
                className="bg-[#333] hover:bg-[#ff003c] text-white px-3 text-xs uppercase transition-colors"
              >
                Copy
              </button>
            </div>
          </div>
        )}

        <button
          onClick={handleExorcise}
          disabled={loading || !inputLog}
          className={`w-full py-3 text-sm font-bold uppercase tracking-widest transition-all
            ${loading 
              ? 'bg-[#333] text-gray-500 cursor-not-allowed' 
              : 'bg-[#ff003c] text-black hover:bg-white hover:text-[#ff003c] neon-box-red'
            }
          `}
        >
          {loading ? 'ANALYZING THREAT...' : 'EXORCISE ERROR'}
        </button>
      </div>
      
      {/* Decorative lines */}
      <div className="absolute top-1/2 right-0 w-2 h-8 bg-[#ff003c] opacity-50"></div>
    </div>
  );
};
