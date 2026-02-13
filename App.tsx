
import React, { useState, useEffect, useCallback } from 'react';
import { Calculator, Sparkles, History as HistoryIcon, Layers, Settings, Moon, Sun, Info } from 'lucide-react';
import StandardCalculator from './components/StandardCalculator';
import AISolver from './components/AISolver';
import HistoryPanel from './components/HistoryPanel';
import { Calculation, CalculatorMode } from './types';

const App: React.FC = () => {
  const [mode, setMode] = useState<CalculatorMode>(CalculatorMode.STANDARD);
  const [history, setHistory] = useState<Calculation[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const addToHistory = (calc: Calculation) => {
    setHistory(prev => [calc, ...prev].slice(0, 50));
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 h-16 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Calculator className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
            MathGenius <span className="text-sm font-medium text-slate-400">AI</span>
          </h1>
        </div>

        <nav className="hidden md:flex items-center gap-1 bg-slate-900/50 p-1 rounded-full border border-slate-800">
          <button 
            onClick={() => setMode(CalculatorMode.STANDARD)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${mode === CalculatorMode.STANDARD ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            Standard
          </button>
          <button 
            onClick={() => setMode(CalculatorMode.AI)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${mode === CalculatorMode.AI ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            <Sparkles className="w-4 h-4" />
            AI Solver
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsHistoryOpen(!isHistoryOpen)}
            className="p-2 text-slate-400 hover:text-white transition-colors relative"
          >
            <HistoryIcon className="w-5 h-5" />
            {history.length > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full" />}
          </button>
          <button className="p-2 text-slate-400 hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 max-w-5xl mx-auto flex flex-col md:flex-row gap-8 justify-center items-start">
        <div className="flex-1 w-full flex flex-col items-center">
          {mode === CalculatorMode.AI ? (
            <AISolver />
          ) : (
            <StandardCalculator onCalculation={addToHistory} />
          )}
        </div>

        {/* Desktop History Sidebar */}
        <div className="hidden lg:block w-80 shrink-0 sticky top-24">
          <HistoryPanel history={history} onClear={clearHistory} />
        </div>
      </main>

      {/* Mobile History Drawer Overlay */}
      {isHistoryOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsHistoryOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-slate-900 border-l border-slate-800 shadow-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <HistoryIcon className="w-5 h-5" /> History
              </h2>
              <button onClick={() => setIsHistoryOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <HistoryPanel history={history} onClear={clearHistory} />
          </div>
        </div>
      )}

      {/* Footer Mobile Nav */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur border border-slate-800 rounded-full p-2 flex gap-2 shadow-2xl z-50">
        <button 
          onClick={() => setMode(CalculatorMode.STANDARD)}
          className={`p-3 rounded-full ${mode === CalculatorMode.STANDARD ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
        >
          <Calculator className="w-6 h-6" />
        </button>
        <button 
          onClick={() => setMode(CalculatorMode.AI)}
          className={`p-3 rounded-full ${mode === CalculatorMode.AI ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
        >
          <Sparkles className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default App;
