import React, { useEffect, useState } from 'react';
import { Brain, Cpu, Database, Wifi } from 'lucide-react';

export const SplashScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 500); // Slight delay before unmounting
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center text-white overflow-hidden">
      {/* Background Grid Effect */}
      <div className="absolute inset-0 opacity-20" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #6366f1 1px, transparent 0)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Icon */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-50 animate-pulse rounded-full"></div>
          <Brain className="w-20 h-20 text-white animate-bounce" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight mb-2 font-mono">
          VERITAS <span className="text-indigo-500">AI</span>
        </h1>
        <p className="text-slate-400 text-sm mb-8 animate-pulse font-mono">
          INITIALIZING NEURAL AUTHENTICITY ENGINE...
        </p>

        {/* Progress Bar */}
        <div className="w-64 h-1 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* System Checks */}
        <div className="mt-8 grid grid-cols-3 gap-8 text-xs text-slate-500 font-mono">
          <div className={`flex flex-col items-center gap-2 transition-opacity duration-500 ${progress > 30 ? 'opacity-100 text-green-400' : 'opacity-30'}`}>
            <Database className="w-4 h-4" />
            <span>KNOWLEDGE BASE</span>
          </div>
          <div className={`flex flex-col items-center gap-2 transition-opacity duration-500 ${progress > 60 ? 'opacity-100 text-green-400' : 'opacity-30'}`}>
            <Cpu className="w-4 h-4" />
            <span>NLP MODULES</span>
          </div>
          <div className={`flex flex-col items-center gap-2 transition-opacity duration-500 ${progress > 90 ? 'opacity-100 text-green-400' : 'opacity-30'}`}>
            <Wifi className="w-4 h-4" />
            <span>GEMINI UPLINK</span>
          </div>
        </div>
      </div>
    </div>
  );
};