import React, { useState } from 'react';
import { Link, FileText, Search, ArrowRight } from 'lucide-react';

interface InputSectionProps {
  onAnalyze: (text: string, isUrl: boolean) => void;
  isLoading: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isLoading }) => {
  const [activeTab, setActiveTab] = useState<'url' | 'text'>('text');
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onAnalyze(inputValue, activeTab === 'url');
  };

  return (
    <div className="w-full max-w-3xl mx-auto mb-12 animate-fade-in-up delay-100">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-700 transition-colors duration-300">
        {/* Tabs */}
        <div className="flex border-b border-slate-100 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('text')}
            className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'text' 
                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400' 
                : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-750'
            }`}
          >
            <FileText className="w-4 h-4" />
            Paste Text
          </button>
          <button
            onClick={() => setActiveTab('url')}
            className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'url' 
                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400' 
                : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-750'
            }`}
          >
            <Link className="w-4 h-4" />
            Paste URL
          </button>
        </div>

        {/* Form */}
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            <div className="relative">
              {activeTab === 'url' ? (
                <input
                  type="url"
                  placeholder="https://example.com/article..."
                  className="w-full p-4 pl-12 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-slate-100"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLoading}
                />
              ) : (
                <textarea
                  placeholder="Paste the news article content here..."
                  className="w-full p-4 min-h-[150px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-slate-100 resize-y"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLoading}
                />
              )}
              <div className="absolute top-4 left-4 text-slate-400 dark:text-slate-500">
                {activeTab === 'url' ? <Link className="w-5 h-5" /> : null}
              </div>
            </div>

            <div className="mt-4 flex justify-between items-center">
               <p className="text-xs text-slate-500 dark:text-slate-400">
                 {activeTab === 'url' ? 'Note: Some sites block direct scraping. Text paste is recommended.' : 'Provide as much context as possible for accurate analysis.'}
               </p>
               <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold shadow-md transition-all ${
                  isLoading || !inputValue.trim()
                    ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg transform hover:-translate-y-0.5'
                }`}
              >
                {isLoading ? 'Processing...' : 'Analyze Veracity'}
                {!isLoading && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};