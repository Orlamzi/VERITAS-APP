import React from 'react';
import { AnalysisResult, BiasType } from '../types';
import { Clock, ChevronRight } from 'lucide-react';

interface RecentHistoryProps {
  history: AnalysisResult[];
  onSelect: (item: AnalysisResult) => void;
  onClear: () => void;
}

export const RecentHistory: React.FC<RecentHistoryProps> = ({ history, onSelect, onClear }) => {
  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-3xl mx-auto mb-12 animate-fade-in-up delay-200">
      <div className="flex justify-between items-end mb-4 px-2">
        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
          <Clock className="w-5 h-5 text-slate-400 dark:text-slate-500" />
          Recent Analyses
        </h3>
        <button 
          onClick={onClear} 
          className="text-xs text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-colors"
        >
          Clear History
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {history.map((item) => (
          <div 
            key={item.id}
            onClick={() => onSelect(item)}
            className="group bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className={`absolute top-0 left-0 w-1 h-full ${
               item.credibilityScore >= 80 ? 'bg-green-500' :
               item.credibilityScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'
            }`} />
            
            <div className="pl-3">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  {new Date(item.timestamp).toLocaleDateString()}
                </span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    item.credibilityScore >= 80 ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
                    item.credibilityScore >= 50 ? 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                }`}>
                  {item.credibilityScore}% Credible
                </span>
              </div>
              
              <h4 className="text-sm font-medium text-slate-800 dark:text-slate-200 line-clamp-2 mb-3 h-10">
                {item.originalQuery}
              </h4>

              <div className="flex justify-between items-center">
                 <span className={`text-[10px] uppercase font-bold tracking-wider ${
                    item.bias === BiasType.NEUTRAL ? 'text-slate-500 dark:text-slate-400' :
                    item.bias === BiasType.POLITICAL ? 'text-blue-500 dark:text-blue-400' :
                    item.bias === BiasType.SENSATIONAL ? 'text-purple-500 dark:text-purple-400' : 'text-orange-500 dark:text-orange-400'
                 }`}>
                   {item.bias}
                 </span>
                 <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};