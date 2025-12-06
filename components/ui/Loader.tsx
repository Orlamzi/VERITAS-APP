import React from 'react';

export const Loader: React.FC<{ message?: string }> = ({ message = "Analyzing..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-200 dark:border-indigo-900 rounded-full animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full border-t-4 border-indigo-600 dark:border-indigo-400 rounded-full animate-spin"></div>
      </div>
      <p className="text-slate-600 dark:text-slate-400 font-medium animate-pulse">{message}</p>
    </div>
  );
};