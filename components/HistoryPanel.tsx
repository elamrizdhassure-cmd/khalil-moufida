
import React from 'react';
import { Trash2, Calculator } from 'lucide-react';
import { Calculation } from '../types';

interface Props {
  history: Calculation[];
  onClear: () => void;
}

const HistoryPanel: React.FC<Props> = ({ history, onClear }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
          Recent Calculations
        </h3>
        {history.length > 0 && (
          <button 
            onClick={onClear}
            className="p-2 text-slate-400 hover:text-red-400 transition-colors"
            title="Clear History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
            <Calculator className="text-slate-600 w-8 h-8" />
          </div>
          <p className="text-slate-500 text-sm">No recent calculations yet.<br/>Start using the keypad above.</p>
        </div>
      ) : (
        <div className="space-y-3 overflow-y-auto pr-2 max-h-[calc(100vh-250px)]">
          {history.map((calc) => (
            <div 
              key={calc.id} 
              className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800/50 hover:border-indigo-500/30 transition-all group"
            >
              <div className="text-sm text-slate-500 mb-1 group-hover:text-slate-400 transition-colors mono-font truncate">
                {calc.expression}
              </div>
              <div className="text-lg font-bold text-white mono-font truncate">
                = {calc.result}
              </div>
              <div className="text-[10px] text-slate-600 mt-2 uppercase tracking-tighter">
                {new Date(calc.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPanel;
