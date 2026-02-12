
import { SensorData, PredictionResult, RiskLevel, ModelMetrics } from '../types';
import { RISK_THRESHOLDS } from '../constants';

/**
 * Simulates a Random Forest model logic.
 * In a real app, this would be a loaded .pkl or TensorFlow model.
 */
export const predictLandslide = (data: SensorData): PredictionResult => {
  // Weighted heuristic simulating a non-linear Random Forest behavior
  const moistureScore = (data.soilMoistureSurface * 0.2 + data.soilMoistureMid * 0.1) / 100;
  const rainScore = Math.min(data.rainfall / 50, 1.0) * 0.35;
  const tiltScore = Math.min(data.tiltAngle / 45, 1.0) * 0.25;
  const vibScore = Math.min(data.vibration / 10, 1.0) * 0.1;

  const totalProb = Math.min(moistureScore + rainScore + tiltScore + vibScore, 1.0);

  let level = RiskLevel.LOW;
  if (totalProb > RISK_THRESHOLDS.MEDIUM) {
    level = RiskLevel.HIGH;
  } else if (totalProb > RISK_THRESHOLDS.LOW) {
    level = RiskLevel.MEDIUM;
  }

  return { probability: totalProb, level };
};

export const generateRandomSensorData = (): SensorData => {
  return {
    soilMoistureSurface: Math.floor(Math.random() * 60) + 10,
    soilMoistureMid: Math.floor(Math.random() * 50) + 20,
    rainfall: Math.floor(Math.random() * 15),
    tiltAngle: Number((Math.random() * 10).toFixed(2)),
    vibration: Number((Math.random() * 2).toFixed(2)),
    timestamp: new Date().toLocaleTimeString(),
  };
};

export const getModelMetrics = (): ModelMetrics => {
  return {
    accuracy: 0.942,
    precision: 0.925,
    recall: 0.918,
    f1: 0.921,
    confusionMatrix: [
      [842, 38], // Predicted False, Actual False | Predicted False, Actual True
      [22, 98]   // Predicted True, Actual False  | Predicted True, Actual True
    ]
  };
};

/**
 * Creates a "synthetic dataset" for visualization purposes.
 */
export const generateHistory = (count: number): SensorData[] => {
  const history: SensorData[] = [];
  const now = new Date();
  for (let i = count; i > 0; i--) {
    const time = new Date(now.getTime() - i * 5000);
    history.push({
      ...generateRandomSensorData(),
      timestamp: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    });
  }
  return history;
};
