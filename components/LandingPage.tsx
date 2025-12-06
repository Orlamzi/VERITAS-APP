import React from 'react';
import { ShieldCheck, Search, Activity, Lock, Globe, Zap } from 'lucide-react';
import { ModelViz } from './ModelViz';

interface LandingPageProps {
  children: React.ReactNode; // The InputSection will be passed here
}

export const LandingPage: React.FC<LandingPageProps> = ({ children }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-8 animate-fade-in-down">
            <Zap className="w-3 h-3" />
            Powered by Gemini 2.5 + Hybrid NLP
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight animate-fade-in-down delay-100">
            Decode the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">Truth</span>
            <br />
            in Real-Time.
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up delay-200">
            An advanced AI platform that instantly analyzes news credibility, detects bias, and verifies facts using a hybrid neural architecture.
          </p>

          {/* Input Section Container */}
          <div className="relative z-20 animate-fade-in-up delay-300">
            {children}
          </div>

          {/* Live Model Viz - Showing the "Engine" */}
          <div className="mt-16 max-w-4xl mx-auto animate-fade-in-up delay-500">
             <div className="text-sm font-mono text-slate-400 mb-4 uppercase tracking-widest">Live Engine Status</div>
             <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2">
               <ModelViz />
             </div>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 dark:bg-purple-900/20 rounded-full blur-[128px] opacity-50"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-indigo-300 dark:bg-indigo-900/20 rounded-full blur-[128px] opacity-50"></div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Intelligence at Scale</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Our multi-layered analysis pipeline breaks down content into verifiable atomic units.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6 text-indigo-500" />}
              title="Credibility Scoring"
              desc="Deep analysis of source reputation and writing patterns generates a 0-100 trust score."
            />
            <FeatureCard 
              icon={<Activity className="w-6 h-6 text-rose-500" />}
              title="Bias Detection"
              desc="NLP algorithms identify sensationalism, political leaning, and emotional manipulation."
            />
            <FeatureCard 
              icon={<Search className="w-6 h-6 text-amber-500" />}
              title="Fact Verification"
              desc="Cross-references claims against trusted knowledge bases and fact-check repositories."
            />
            <FeatureCard 
              icon={<Lock className="w-6 h-6 text-emerald-500" />}
              title="Secure Analysis"
              desc="Privacy-first architecture ensuring your queries remain anonymous and secure."
            />
            <FeatureCard 
              icon={<Globe className="w-6 h-6 text-blue-500" />}
              title="Global Context"
              desc="Understands nuance across different regions and journalistic standards."
            />
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-purple-500" />}
              title="Real-Time Processing"
              desc="Powered by Gemini 2.5 Flash for sub-second analysis latency."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard: React.FC<{icon: React.ReactNode, title: string, desc: string}> = ({ icon, title, desc }) => (
  <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
    <div className="w-12 h-12 rounded-lg bg-slate-50 dark:bg-slate-700/50 flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">
      {desc}
    </p>
  </div>
);
