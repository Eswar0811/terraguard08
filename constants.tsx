
import React from 'react';
import { Droplets, CloudRain, ShieldAlert, Activity, TrendingUp } from 'lucide-react';

export const SENSOR_CONFIG = {
  soilMoistureSurface: { label: 'Surface Moisture', unit: '%', icon: <Droplets className="w-5 h-5" />, color: '#3b82f6' },
  soilMoistureMid: { label: 'Mid Moisture', unit: '%', icon: <Droplets className="w-5 h-5" />, color: '#60a5fa' },
  rainfall: { label: 'Rainfall Intensity', unit: 'mm/h', icon: <CloudRain className="w-5 h-5" />, color: '#1d4ed8' },
  tiltAngle: { label: 'Tilt Angle', unit: '°', icon: <TrendingUp className="w-5 h-5" />, color: '#f97316' },
  vibration: { label: 'Ground Vibration', unit: 'Hz', icon: <Activity className="w-5 h-5" />, color: '#ef4444' },
};

export const RISK_THRESHOLDS = {
  LOW: 0.4,
  MEDIUM: 0.7,
};
