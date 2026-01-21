
export type AppMode = 'AUTO' | 'OPT' | 'ISO';

export interface TransformerInputs {
  coreWidth: number;
  coreThickness: number;
  voltageIn: number;
  voltageOut: number;
  targetWatt: number;
}

export interface OptInputs {
  circuitType: 'SE' | 'PP';
  coreWidth: number;
  coreThickness: number;
  targetWatt: number;
  freqLow: number;
  zPri: number;
  zSec: number;
}

export interface IsoOutput {
  voltage: number;
  current: number;
  enabled: boolean;
}

export interface IsoInputs {
  coreWidth: number;
  coreThickness: number;
  voltageIn: number;
  outputs: IsoOutput[];
}

export interface CalculationResult {
  coreArea: number;
  maxWattage: number;
  loadPercentage: number;
  isCoreOk: boolean;
  tpv: number;
  turns: {
    common: number;
    tap: number;
    end: number;
  };
  currents: {
    input: number;
    output: number;
    maxInWinding: number;
  };
  wire: {
    swg: string;
    maxCurrent: number;
    diameterMm: number;
    weightKg: number;
  };
}

export interface OptResult {
  coreArea: number;
  impedanceRatio: string;
  turnsRatio: number;
  vPri: number;
  vSec: number;
  turnsPri: number;
  turnsSec: number;
  turnsPriL1: number;
  turnsPriL2: number;
  currentPriMa: number;
  currentSecA: number;
  wirePri: WireGauge;
  wireSec: WireGauge;
  weightPriKg: number;
  weightSecKg: number;
  weightTotalKg: number;
  density: number;
  isFitting: boolean;
}

export interface IsoResult {
  coreArea: number;
  tpv: number;
  totalVA: number;
  maxVA: number;
  isCoreOk: boolean;
  primary: {
    turns: number;
    current: number;
    wire: WireGauge;
    weightKg: number;
  };
  secondaries: {
    turns: number;
    current: number;
    wire: WireGauge;
    va: number;
    weightKg: number;
  }[];
  weightTotalKg: number;
}

export interface WireGauge {
  swg: number;
  diameterMm: number;
  ampacity: number;
}
