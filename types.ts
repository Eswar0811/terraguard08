
export interface SensorData {
  soilMoistureSurface: number; // 0-100%
  soilMoistureMid: number;     // 0-100%
  rainfall: number;            // mm/h
  tiltAngle: number;           // degrees
  vibration: number;           // Hz
  timestamp: string;
}

export interface LocationInfo {
  siteName: string;
  region: string;
  subRegion: string;
  coordinates: string;
  elevation: string;
  installationDate: string;
  geologyType: string;
  riskClass: string;
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface PredictionResult {
  probability: number;
  level: RiskLevel;
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  confusionMatrix: [[number, number], [number, number]];
}
