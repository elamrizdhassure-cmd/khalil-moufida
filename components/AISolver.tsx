
import React, { useState, useRef } from 'react';
import { Camera, Image as ImageIcon, Send, Loader2, BookOpen, ChevronRight, X } from 'lucide-react';
import { solveMathProblem } from '../services/geminiService';
import { AIResponse } from '../types';

const AISolver: React.FC = () => {
  const [input, setInput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<AIResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSolve = async () => {
    if (!input && !image) return;
    
    setLoading(true);
    setResponse(null);
    try {
      const res = await solveMathProblem(input || "Solve the problem in the attached image.", image || undefined);
      setResponse(res);
    } catch (error) {
      console.error("AI Solving error", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl space-y-6">
      <div className="bg-slate-900/50 backdrop-blur-xl p-6 rounded-3xl border border-slate-800 shadow-2xl">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <BookOpen className="text-indigo-500 w-5 h-5" />
          Smart Problem Solver
        </h2>
        
        <div className="relative mb-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a math problem or describe it..."
            className="w-full h-32 bg-slate-800/50 rounded-2xl p-4 text-slate-200 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none transition-all placeholder:text-slate-500"
          />
          
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="p-2 bg-slate-700/50 hover:bg-slate-700 rounded-xl text-slate-300 transition-colors"
              title="Upload Image"
            >
              <ImageIcon className="w-5 h-5" />
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*"
            />
          </div>
        </div>

        {image && (
          <div className="relative mb-4 w-fit group">
            <img src={image} alt="Math problem" className="max-h-40 rounded-xl border border-slate-700 shadow-lg" />
            <button 
              onClick={() => setImage(null)}
              className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <button
          onClick={handleSolve}
          disabled={loading || (!input && !image)}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-indigo-600/20"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing with Gemini...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Solve Problem
            </>
          )}
        </button>
      </div>

      {response && (
        <div className="bg-slate-900/50 backdrop-blur-xl p-8 rounded-3xl border border-slate-800 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1 block">Solution</span>
            <div className="text-3xl font-bold text-white mono-font">{response.solution}</div>
          </div>
          
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1 block">Summary</span>
            <p className="text-slate-300 leading-relaxed">{response.explanation}</p>
          </div>

          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1 block">Step-by-Step Guide</span>
            {response.steps.map((step, idx) => (
              <div key={idx} className="flex gap-4 items-start p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                <div className="shrink-0 w-8 h-8 rounded-full bg-indigo-600/20 flex items-center justify-center text-indigo-400 font-bold">
                  {idx + 1}
                </div>
                <p className="text-slate-200 mt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AISolver;
