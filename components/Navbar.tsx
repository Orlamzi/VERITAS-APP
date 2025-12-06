import React from 'react';
import { ShieldCheck, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode }) => {
  return (
    <nav className="fixed w-full z-40 top-0 transition-colors duration-300 border-b border-slate-200/50 dark:border-slate-800/50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => window.location.reload()}>
            <div className="relative">
               <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-20 rounded-full"></div>
               <ShieldCheck className="relative h-8 w-8 text-indigo-600 dark:text-indigo-500" />
            </div>
            <span className="ml-2 text-xl font-bold text-slate-900 dark:text-white tracking-tight font-mono">Veritas <span className="text-indigo-600 dark:text-indigo-500">AI</span></span>
          </div>
          
          <div className="flex items-center space-x-4">
             <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-100 dark:border-indigo-800/50">
               <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
               Live System
             </span>
             <button 
               onClick={toggleDarkMode}
               className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
               aria-label="Toggle Dark Mode"
             >
               {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};