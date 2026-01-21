
import { WireGauge } from './types';

// Standard Wire Gauge (SWG) Table - Simplified for common transformer use
// Ampacity estimated based on typical transformer current density (~2.5 - 3.5 A/mm2)
export const SWG_TABLE: WireGauge[] = [
  { swg: 10, diameterMm: 3.25, ampacity: 15.0 },
  { swg: 11, diameterMm: 2.95, ampacity: 12.5 },
  { swg: 12, diameterMm: 2.64, ampacity: 10.0 },
  { swg: 13, diameterMm: 2.34, ampacity: 8.0 },
  { swg: 14, diameterMm: 2.03, ampacity: 6.0 },
  { swg: 15, diameterMm: 1.83, ampacity: 4.8 },
  { swg: 16, diameterMm: 1.63, ampacity: 3.8 },
  { swg: 17, diameterMm: 1.42, ampacity: 2.9 },
  { swg: 18, diameterMm: 1.22, ampacity: 2.1 },
  { swg: 19, diameterMm: 1.02, ampacity: 1.5 },
  { swg: 20, diameterMm: 0.91, ampacity: 1.2 },
  { swg: 21, diameterMm: 0.81, ampacity: 0.95 },
  { swg: 22, diameterMm: 0.71, ampacity: 0.75 },
  { swg: 23, diameterMm: 0.61, ampacity: 0.55 },
  { swg: 24, diameterMm: 0.56, ampacity: 0.45 },
  { swg: 25, diameterMm: 0.51, ampacity: 0.38 },
  { swg: 26, diameterMm: 0.46, ampacity: 0.31 },
  { swg: 27, diameterMm: 0.42, ampacity: 0.25 },
  { swg: 28, diameterMm: 0.38, ampacity: 0.21 },
  { swg: 29, diameterMm: 0.35, ampacity: 0.17 },
  { swg: 30, diameterMm: 0.32, ampacity: 0.14 },
];
