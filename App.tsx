
import React, { useState, useCallback, useEffect } from 'react';
import { TransformerInputs, CalculationResult, AppMode, OptInputs, OptResult, IsoInputs, IsoResult } from './types';
import { calculateTransformer } from './utils/calculations';
import { calculateOpt } from './utils/optCalculations';
import { calculateIso } from './utils/isoCalculations';
import InputSection from './components/InputSection';
import ResultPanel from './components/ResultPanel';
import OptInputSection from './components/OptInputSection';
import OptResultPanel from './components/OptResultPanel';
import IsoInputSection from './components/IsoInputSection';
import IsoResultPanel from './components/IsoResultPanel';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('AUTO');
  
  // States for Auto Transformer (Set defaults as requested)
  const [autoInputs, setAutoInputs] = useState<TransformerInputs>({
    coreWidth: 0,
    coreThickness: 0,
    voltageIn: 220,
    voltageOut: 100,
    targetWatt: 0
  });
  const [autoResult, setAutoResult] = useState<CalculationResult | null>(null);

  // States for OPT Transformer
  const [optInputs, setOptInputs] = useState<OptInputs>({
    circuitType: 'SE',
    coreWidth: 0,
    coreThickness: 0,
    targetWatt: 0,
    freqLow: 0,
    zPri: 0,
    zSec: 0
  });
  const [optResult, setOptResult] = useState<OptResult | null>(null);

  // States for Isolation Transformer
  const [isoInputs, setIsoInputs] = useState<IsoInputs>({
    coreWidth: 0,
    coreThickness: 0,
    voltageIn: 220,
    outputs: [
      { voltage: 100, current: 0, enabled: true },
      { voltage: 0, current: 0, enabled: false },
      { voltage: 0, current: 0, enabled: false },
    ]
  });
  const [isoResult, setIsoResult] = useState<IsoResult | null>(null);

  // Main calculation logic with explicit scroll trigger
  const handleCalculate = useCallback((shouldScroll: boolean = false) => {
    if (mode === 'AUTO') {
      if (autoInputs.coreWidth > 0 && autoInputs.coreThickness > 0) {
        setAutoResult(calculateTransformer(autoInputs));
      } else {
        setAutoResult(null);
      }
    } else if (mode === 'OPT') {
      if (optInputs.coreWidth > 0 && optInputs.coreThickness > 0) {
        setOptResult(calculateOpt(optInputs));
      } else {
        setOptResult(null);
      }
    } else if (mode === 'ISO') {
      if (isoInputs.coreWidth > 0 && isoInputs.coreThickness > 0) {
        setIsoResult(calculateIso(isoInputs));
      } else {
        setIsoResult(null);
      }
    }
    
    // Only scroll if triggered by user click
    if (shouldScroll) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const target = document.getElementById('result-section');
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      });
    }
  }, [mode, autoInputs, optInputs, isoInputs]);

  // Initial mount: ensure we stay at top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Background calculation without scrolling
  useEffect(() => {
    handleCalculate(false);
  }, [handleCalculate]);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-200 mb-6 transform -rotate-3 hover:rotate-0 transition-transform">
            <i className="fas fa-microchip text-2xl"></i>
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-3 text-center">
            Electrical <span className="text-blue-600">Design</span> Pro
          </h1>
          
          {/* Mode Switcher */}
          <div className="flex justify-center mt-8 no-print">
            <div className="bg-slate-200/50 p-1.5 rounded-2xl flex flex-wrap justify-center gap-1 backdrop-blur-sm border border-slate-200 shadow-sm">
              <button 
                onClick={() => setMode('AUTO')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all ${mode === 'AUTO' ? 'bg-white shadow text-blue-600 scale-[1.02]' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <i className="fas fa-sync"></i> Auto
              </button>
              <button 
                onClick={() => setMode('OPT')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all ${mode === 'OPT' ? 'bg-white shadow text-indigo-600 scale-[1.02]' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <i className="fas fa-music"></i> OPT
              </button>
              <button 
                onClick={() => setMode('ISO')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all ${mode === 'ISO' ? 'bg-white shadow text-emerald-600 scale-[1.02]' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <i className="fas fa-shield-alt"></i> Isolation
              </button>
            </div>
          </div>
        </header>

        <main className="space-y-8">
          <div className="relative z-20">
            {mode === 'AUTO' && (
              <InputSection 
                inputs={autoInputs} 
                setInputs={setAutoInputs} 
                onCalculate={() => handleCalculate(true)} 
              />
            )}
            {mode === 'OPT' && (
              <OptInputSection 
                inputs={optInputs} 
                setInputs={setOptInputs} 
                onCalculate={() => handleCalculate(true)} 
              />
            )}
            {mode === 'ISO' && (
              <IsoInputSection 
                inputs={isoInputs} 
                setInputs={setIsoInputs} 
                onCalculate={() => handleCalculate(true)} 
              />
            )}
          </div>

          <div id="result-section" className="animate-in fade-in slide-in-from-bottom-8 duration-700 scroll-mt-10">
            {mode === 'AUTO' && autoResult && <ResultPanel result={autoResult} inputs={autoInputs} />}
            {mode === 'OPT' && optResult && <OptResultPanel result={optResult} inputs={optInputs} />}
            {mode === 'ISO' && isoResult && <IsoResultPanel result={isoResult} />}
          </div>
        </main>

        <footer className="mt-20 text-center space-y-4 no-print">
          <p className="text-slate-400 text-sm font-medium">
            © {new Date().getFullYear()} Electrical Design Suite • v2.3.0 • Focus on UX
          </p>
        </footer>
      </div>
      
      {/* Decorative background elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className={`absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] transition-colors duration-1000 ${mode === 'AUTO' ? 'bg-blue-100/40' : mode === 'OPT' ? 'bg-indigo-100/40' : 'bg-emerald-100/40'}`}></div>
        <div className={`absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] transition-colors duration-1000 ${mode === 'AUTO' ? 'bg-indigo-100/40' : mode === 'OPT' ? 'bg-purple-100/40' : 'bg-teal-100/40'}`}></div>
      </div>
    </div>
  );
};

export default App;
