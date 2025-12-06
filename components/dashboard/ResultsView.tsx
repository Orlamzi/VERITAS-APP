
import React, { useState } from 'react';
import { AnalysisResult, BiasType, ClaimStatus } from '../../types';
import { RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { AlertTriangle, CheckCircle, HelpCircle, Info, Flag, Share2, Copy, Download, Code, Brain, Server, Globe } from 'lucide-react';
import { ModelViz } from '../ModelViz';

interface ResultsViewProps {
  result: AnalysisResult;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ result }) => {
  const [copied, setCopied] = useState(false);
  const [showModel, setShowModel] = useState(true);

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#16a34a'; // green-600
    if (score >= 50) return '#eab308'; // yellow-500
    return '#dc2626'; // red-600
  };

  const scoreData = [
    {
      name: 'Credibility',
      uv: result.credibilityScore,
      fill: getScoreColor(result.credibilityScore),
    },
  ];

  const breakdownData = [
    { name: 'Source', score: result.trustScoreBreakdown.sourceReliability },
    { name: 'Facts', score: result.trustScoreBreakdown.factualAccuracy },
    { name: 'Language', score: result.trustScoreBreakdown.linguisticObjectivity },
  ];

  const handleShare = () => {
    const text = `Veritas AI Analysis\n\nCredibility Score: ${result.credibilityScore}/100\nBias Detected: ${result.bias}\nSummary: ${result.summary}\n\nPowered by Orlamzi`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(result, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `analysis-${result.id}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pb-20 space-y-8">
      
      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-2">
          {result.analysisSource === 'python-ml' ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800">
              <Server className="w-3.5 h-3.5" />
              Engine: Python ML Backend
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              <Globe className="w-3.5 h-3.5" />
              Engine: Browser Simulation
            </span>
          )}
        </div>

        <div className="flex gap-3">
          <button 
            onClick={() => setShowModel(!showModel)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border rounded-lg transition-colors ${
              showModel 
                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
                : 'text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <Brain className="w-4 h-4" />
            {showModel ? 'Hide Model Viz' : 'Show Model Viz'}
          </button>
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            JSON
          </button>
          <button 
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            {copied ? <CheckCircle className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}
            {copied ? 'Copied' : 'Share'}
          </button>
        </div>
      </div>

      {/* Model Visualization Section */}
      {showModel && (
        <div className="animate-fade-in-down">
          <ModelViz />
        </div>
      )}

      {/* Top Row: Score & Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Credibility Score Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center relative overflow-hidden transition-colors">
          <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 absolute top-6 left-6">Credibility Score</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart cx="50%" cy="50%" innerRadius="70%" outerRadius="100%" barSize={20} data={scoreData} startAngle={180} endAngle={0}>
                <RadialBar
                  label={{ position: 'insideStart', fill: '#fff' }}
                  background={{ fill: '#f1f5f9' }}
                  dataKey="uv"
                  cornerRadius={10}
                />
                <text x="50%" y="45%" textAnchor="middle" dominantBaseline="middle" className="text-5xl font-bold text-slate-800 dark:text-white">
                  {result.credibilityScore}
                </text>
                <text x="50%" y="60%" textAnchor="middle" dominantBaseline="middle" className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                  / 100
                </text>
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-[-40px] text-center">
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
              result.credibilityScore >= 80 ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' :
              result.credibilityScore >= 50 ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300' : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
            }`}>
              {result.credibilityScore >= 80 ? 'High Credibility' :
               result.credibilityScore >= 50 ? 'Questionable' : 'Low Credibility'}
            </span>
          </div>
        </div>

        {/* AI Summary Card */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Info className="w-5 h-5 text-indigo-500" />
              AI Assessment
            </h3>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${
               result.bias === BiasType.NEUTRAL ? 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600' :
               result.bias === BiasType.POLITICAL ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800' :
               result.bias === BiasType.SENSATIONAL ? 'bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800' :
               'bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800'
            }`}>
              {result.bias} Bias
            </span>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
            {result.summary}
          </p>
          
          {/* Trust Breakdown Mini Charts */}
          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
             <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4 uppercase tracking-wider">Trust Score Factors</h4>
             <div className="h-32 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={breakdownData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                   <XAxis type="number" domain={[0, 100]} hide />
                   <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12, fill: '#94a3b8'}} />
                   <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#fff' }} />
                   <Bar dataKey="score" barSize={16} radius={[0, 4, 4, 0]}>
                      {breakdownData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.score > 70 ? '#6366f1' : entry.score > 40 ? '#f59e0b' : '#ef4444'} />
                      ))}
                   </Bar>
                 </BarChart>
               </ResponsiveContainer>
             </div>
          </div>
        </div>
      </div>

      {/* NLP Metrics (Dynamically sourced) */}
      <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400">
            <Code className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Linguistic & NLP Metrics</h3>
          </div>
          <span className="text-xs text-slate-400 border border-slate-200 dark:border-slate-700 rounded px-2 py-0.5 font-mono">
            {result.analysisSource === 'python-ml' ? 'src: nltk_backend' : 'src: ts_client'}
          </span>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
             <p className="text-xs text-slate-500 uppercase font-semibold">Readability</p>
             <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{result.nlpMetrics.readingLevel}</p>
             <p className="text-xs text-slate-400 mt-1">Score: {result.nlpMetrics.readabilityScore}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
             <p className="text-xs text-slate-500 uppercase font-semibold">Subjectivity</p>
             <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{(result.nlpMetrics.subjectivityScore * 100).toFixed(0)}%</p>
             <p className="text-xs text-slate-400 mt-1">Opinionated Density</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
             <p className="text-xs text-slate-500 uppercase font-semibold">Sentiment Polarity</p>
             <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{result.nlpMetrics.sentimentScore > 0 ? '+' : ''}{result.nlpMetrics.sentimentScore}</p>
             <p className="text-xs text-slate-400 mt-1">-1.0 (Neg) to 1.0 (Pos)</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
             <p className="text-xs text-slate-500 uppercase font-semibold">Complexity</p>
             <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{result.nlpMetrics.complexWords}</p>
             <p className="text-xs text-slate-400 mt-1">Complex words count</p>
          </div>
        </div>
      </div>

      {/* Middle Row: Fact Checks & Flags */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Fact Verification Table */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
             <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
               <CheckCircle className="w-5 h-5 text-green-500" />
               Fact Verification
             </h3>
             <span className="text-xs text-slate-400 dark:text-slate-500">
               {result.claims.length} Claims Extracted
             </span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {result.claims.map((claim, idx) => (
              <div key={idx} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-slate-800 dark:text-slate-200 font-medium mb-1">"{claim.claim}"</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{claim.explanation}</p>
                    {claim.source && (
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-xs text-slate-400 dark:text-slate-500">Source:</span>
                        <span className="text-xs text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-2 py-0.5 rounded-full truncate max-w-[200px]">{claim.source}</span>
                      </div>
                    )}
                  </div>
                  <div className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1 ${
                    claim.status === ClaimStatus.VERIFIED ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800' :
                    claim.status === ClaimStatus.FALSE ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800' :
                    'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800'
                  }`}>
                    {claim.status === ClaimStatus.VERIFIED && <CheckCircle className="w-3 h-3" />}
                    {claim.status === ClaimStatus.FALSE && <AlertTriangle className="w-3 h-3" />}
                    {claim.status === ClaimStatus.UNCERTAIN && <HelpCircle className="w-3 h-3" />}
                    {claim.status}
                  </div>
                </div>
              </div>
            ))}
            {result.claims.length === 0 && (
              <div className="p-8 text-center text-slate-400 dark:text-slate-500">No specific factual claims detected.</div>
            )}
          </div>
        </div>

        {/* Warning Flags */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700 bg-red-50 dark:bg-red-900/20">
            <h3 className="text-lg font-semibold text-red-800 dark:text-red-300 flex items-center gap-2">
              <Flag className="w-5 h-5" />
              Red Flags Detected
            </h3>
          </div>
          <div className="p-6">
            <ul className="space-y-4">
              {result.flags.map((flag, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-1.5 min-w-[6px] h-[6px] rounded-full bg-red-500 dark:bg-red-400"></div>
                  <span className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{flag}</span>
                </li>
              ))}
              {result.flags.length === 0 && (
                <li className="text-slate-400 dark:text-slate-500 italic">No major red flags detected.</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
