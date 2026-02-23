export type LogType = 'INFO' | 'WARNING' | 'CRITICAL' | 'SUCCESS';

export interface LogEntry {
  id: string;
  timestamp: string;
  source: string;
  message: string;
  type: LogType;
}

export enum GaugeColor {
  RED = '#FF003C',
  VIOLET = '#E056FD',
  AMBER = '#FFB000',
  CYAN = '#00F3FF'
}

export interface SystemMetrics {
  cpu: number;
  ram: number;
  disk: number;
  temp: number;
  network: number;
}

export interface LogAnalysisResponse {
  analysis: string;
  solution: string;
  confidence: number;
}