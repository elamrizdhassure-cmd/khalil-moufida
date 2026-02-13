
import React, { useState, useEffect } from 'react';
import { Delete, RotateCcw, Equal, Percent, Divide, X, Minus, Plus } from 'lucide-react';
import { Calculation } from '../types';

interface Props {
  onCalculation: (calc: Calculation) => void;
}

const StandardCalculator: React.FC<Props> = ({ onCalculation }) => {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  const handleInput = (val: string) => {
    setExpression(prev => prev + val);
  };

  const handleClear = () => {
    setExpression('');
    setResult('');
  };

  const handleDelete = () => {
    setExpression(prev => prev.slice(0, -1));
  };

  const calculate = () => {
    try {
      // Basic sanitization for simple evaluation
      // In a real app, use a proper parser like mathjs
      const sanitized = expression
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/%/g, '/100');
      
      const evalResult = eval(sanitized);
      const stringResult = String(evalResult);
      
      setResult(stringResult);
      onCalculation({
        id: Date.now().toString(),
        expression,
        result: stringResult,
        timestamp: Date.now()
      });
    } catch (e) {
      setResult('Error');
    }
  };

  const buttons = [
    { label: 'AC', action: handleClear, type: 'special' },
    { label: '(', action: () => handleInput('('), type: 'special' },
    { label: ')', action: () => handleInput(')'), type: 'special' },
    { label: '÷', action: () => handleInput('÷'), type: 'operator' },
    { label: '7', action: () => handleInput('7'), type: 'num' },
    { label: '8', action: () => handleInput('8'), type: 'num' },
    { label: '9', action: () => handleInput('9'), type: 'num' },
    { label: '×', action: () => handleInput('×'), type: 'operator' },
    { label: '4', action: () => handleInput('4'), type: 'num' },
    { label: '5', action: () => handleInput('5'), type: 'num' },
    { label: '6', action: () => handleInput('6'), type: 'num' },
    { label: '-', action: () => handleInput('-'), type: 'operator' },
    { label: '1', action: () => handleInput('1'), type: 'num' },
    { label: '2', action: () => handleInput('2'), type: 'num' },
    { label: '3', action: () => handleInput('3'), type: 'num' },
    { label: '+', action: () => handleInput('+'), type: 'operator' },
    { label: '0', action: () => handleInput('0'), type: 'num' },
    { label: '.', action: () => handleInput('.'), type: 'num' },
    { label: 'del', action: handleDelete, type: 'special' },
    { label: '=', action: calculate, type: 'equals' },
  ];

  return (
    <div className="w-full max-w-[340px] bg-slate-900/50 backdrop-blur-xl p-6 rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden">
      {/* Display Area */}
      <div className="mb-8 text-right flex flex-col justify-end min-h-[140px] px-4">
        <div className="text-slate-400 text-lg mb-2 truncate mono-font">
          {expression || '0'}
        </div>
        <div className="text-white text-5xl font-semibold mono-font overflow-hidden whitespace-nowrap text-ellipsis">
          {result || '0'}
        </div>
      </div>

      {/* Buttons Grid */}
      <div className="grid grid-cols-4 gap-3">
        {buttons.map((btn, idx) => (
          <button
            key={idx}
            onClick={btn.action}
            className={`
              h-14 rounded-2xl flex items-center justify-center text-xl font-medium transition-all duration-200 active:scale-90
              ${btn.type === 'num' ? 'bg-slate-800/50 text-slate-200 hover:bg-slate-700' : ''}
              ${btn.type === 'operator' ? 'bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600 hover:text-white' : ''}
              ${btn.type === 'special' ? 'bg-slate-700/30 text-slate-400 hover:bg-slate-700' : ''}
              ${btn.type === 'equals' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-500' : ''}
              ${btn.label === 'del' ? 'text-red-400' : ''}
            `}
          >
            {btn.label === 'del' ? <Delete className="w-5 h-5" /> : btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StandardCalculator;
