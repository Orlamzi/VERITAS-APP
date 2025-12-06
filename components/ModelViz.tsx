
import React, { useEffect, useState } from 'react';
import { Database, Cpu, Share2, FileText, CheckCircle, Zap } from 'lucide-react';

export const ModelViz: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    { id: 0, label: 'Input Processing', icon: FileText, desc: 'Tokenization & Normalization' },
    { id: 1, label: 'Neural Extraction', icon: Zap, desc: 'Embedding Layers & Attention' },
    { id: 2, label: 'Fact Verification', icon: Database, desc: 'Cross-referencing Knowledge Base' },
    { id: 3, label: 'Credibility Scoring', icon: CheckCircle, desc: 'Final Logit Classification' }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 my-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <Cpu className="w-4 h-4" />
          Live Model Architecture
        </h3>
        <span className="text-xs bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded border border-indigo-200 dark:border-indigo-800">
          Hybrid: NLP + Gemini 2.5
        </span>
      </div>

      <div className="relative">
        {/* Connecting Line */}
        <div className="absolute top-8 left-0 w-full h-1 bg-slate-200 dark:bg-slate-700 z-0"></div>
        <div 
          className="absolute top-8 left-0 h-1 bg-indigo-500 z-0 transition-all duration-500 ease-in-out"
          style={{ width: `${((activeStep) / 3) * 100}%` }}
        ></div>

        <div className="grid grid-cols-4 gap-4 relative z-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === activeStep;
            const isCompleted = idx < activeStep;

            return (
              <div key={step.id} className="flex flex-col items-center text-center group">
                <div 
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 ${
                    isActive 
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-110' 
                      : isCompleted
                        ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-500 text-indigo-600 dark:text-indigo-400'
                        : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-400 dark:text-slate-500'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="mt-4 space-y-1">
                  <p className={`text-sm font-semibold transition-colors ${
                    isActive || isCompleted ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-500'
                  }`}>
                    {step.label}
                  </p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 hidden sm:block">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
