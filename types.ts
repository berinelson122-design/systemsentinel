export interface SystemMetrics {
  cpu: number;
  ram: number;
  disk: number;
  networkIn: number; // Mbps
  networkOut: number; // Mbps
  temperature: number; // Celsius
}

export interface LogAnalysisResponse {
  errorDescription: string;
  fixCommand: string;
  confidence: number;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  source: 'SYSTEM' | 'USER' | 'AI_SENTINEL';
  message: string;
  type: 'INFO' | 'WARNING' | 'CRITICAL' | 'SUCCESS';
}

export enum GaugeColor {
  RED = '#ff003c',
  AMBER = '#ffb000',
  BLUE = '#00f0ff' // Cyberpunk blue for contrast
}
