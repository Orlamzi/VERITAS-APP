import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { InputSection } from './components/InputSection';
import { Loader } from './components/ui/Loader';
import { ResultsView } from './components/dashboard/ResultsView';
import { RecentHistory } from './components/RecentHistory';
import { SplashScreen } from './components/SplashScreen';
import { LandingPage } from './components/LandingPage';
import { analyzeContent } from './services/geminiService';
import { AnalysisResult } from './types';
import { AlertTriangle, ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  // Load history and theme on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('veritas_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }

    const savedTheme = localStorage.getItem('veritas_theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('veritas_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('veritas_theme', 'light');
    }
  };

  const saveToHistory = (newResult: AnalysisResult) => {
    const updatedHistory = [newResult, ...history].slice(0, 4); // Keep last 4
    setHistory(updatedHistory);
    localStorage.setItem('veritas_history', JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('veritas_history');
  };

  const handleAnalyze = async (text: string, isUrl: boolean) => {
    setLoading(true);
    setError(null);
    setResult(null); 
    
    try {
      const data = await analyzeContent(text, isUrl);
      setResult(data);
      saveToHistory(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  // If splash is active, show it
  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${darkMode ? 'dark bg-slate-950' : 'bg-slate-50'}`}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="flex-grow">
        
        {/* LANDING PAGE VIEW (When no result and not loading) */}
        {!result && !loading && (
          <LandingPage>
             <InputSection onAnalyze={handleAnalyze} isLoading={loading} />
             <div className="max-w-3xl mx-auto px-4">
                <RecentHistory history={history} onSelect={setResult} onClear={clearHistory} />
             </div>
          </LandingPage>
        )}

        <div className="container mx-auto px-4 pt-8">
          {/* Error State */}
          {error && (
            <div className="max-w-2xl mx-auto mb-12 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 flex items-start gap-4 animate-shake shadow-lg">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-red-800 dark:text-red-300">Analysis Failed</h3>
                <p className="text-red-700 dark:text-red-400 mt-1">{error}</p>
                <button 
                  onClick={handleReset}
                  className="mt-4 text-sm font-semibold text-red-800 dark:text-red-300 underline hover:text-red-900 dark:hover:text-red-200"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
             <div className="min-h-[50vh] flex flex-col justify-center">
                <Loader message="Analyzing patterns, verifying claims, and calculating trust scores..." />
             </div>
          )}

          {/* Results Dashboard */}
          {result && !loading && (
            <div className="animate-fade-in-up pb-20">
              <div className="max-w-7xl mx-auto flex justify-between items-center mb-6">
                <button 
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 transition-all shadow-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Analyzer
                </button>
                <div className="text-sm font-mono text-slate-400 dark:text-slate-500">
                  ID: {result.id.slice(0, 8)}
                </div>
              </div>
              <ResultsView result={result} />
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 py-8 mt-auto transition-colors z-10 relative">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 dark:text-slate-500 text-sm">
          <p>© 2024 Veritas AI. Academic Project Prototype.</p>
          <p className="mt-2 font-medium text-indigo-500 dark:text-indigo-400">Powered by Orlamzi</p>
        </div>
      </footer>
    </div>
  );
};

export default App;