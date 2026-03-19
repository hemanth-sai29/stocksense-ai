import React, { useState, useEffect } from 'react';
import { Brain, Search, Sparkles, TrendingUp, AlertTriangle, ShieldCheck, MessageCircle } from 'lucide-react';
import { getStocks, searchStocks, getRecommendation } from '../services/api';
import { Link } from 'react-router-dom';

const AIInsights = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query.length < 2) return;
    setLoading(true);
    try {
      const res = await searchStocks(query);
      setResults(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async (symbol) => {
    setAnalyzing(true);
    setResults([]);
    try {
      // Fake delay for UI "thinking" effect
      await new Promise(r => setTimeout(r, 1500));
      const res = await getRecommendation(symbol);
      setAiResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="page-container animate-fade-in pb-12 max-w-4xl mx-auto">
      <header className="mb-10 text-center">
        <div className="inline-flex items-center justify-center p-3 w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/20 to-purple-500/20 border border-brand-500/30 mb-4 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
          <Brain size={32} className="text-brand-400" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
          AI Investment <span className="gradient-text">Intelligence</span>
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto text-lg">
          Ask our AI engine to analyze any Indian stock. It evaluates fundamentals, technical signals, and social sentiment to generate actionable insights.
        </p>
      </header>

      {/* Search Box */}
      <div className="glass-card p-2 md:p-3 max-w-2xl mx-auto mb-10 relative z-20">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter stock symbol (e.g., RELIANCE, TCS)..." 
              className="w-full bg-surface-900 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500/50"
            />
          </div>
          <button type="submit" className="btn-primary py-3.5 px-6 whitespace-nowrap flex items-center gap-2">
            {loading ? <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : <><Sparkles size={18} /> Analyze</>}
          </button>
        </form>

        {results.length > 0 && (
          <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-surface-800 border border-white/10 rounded-xl p-2 shadow-2xl animate-fade-in">
            {results.map(r => (
              <button 
                key={r.symbol}
                onClick={() => handleAnalyze(r.symbol)}
                className="w-fulltext-left flex items-center justify-between p-3 hover:bg-white/5 rounded-lg transition-colors w-full"
              >
                <div className="text-left">
                  <div className="font-bold text-white">{r.symbol}</div>
                  <div className="text-sm text-gray-400">{r.name}</div>
                </div>
                <div className="text-brand-400 text-sm font-medium">Analyze →</div>
              </button>
            ))}
          </div>
        )}
      </div>

      {analyzing && (
        <div className="py-20 text-center animate-pulse">
          <Brain size={48} className="text-brand-400 mx-auto mb-4 animate-bounce" />
          <h3 className="text-xl font-bold text-white mb-2">Analyzing Data Points...</h3>
          <p className="text-gray-400 font-mono text-sm max-w-sm mx-auto">Crunching P/E ratios, parsing news sentiment, and evaluating technical indicators for {query.toUpperCase()}</p>
        </div>
      )}

      {aiResult && !analyzing && (
        <div className="animate-slide-up space-y-6">
          <div className="flex justify-between items-center mb-2 px-2">
            <h2 className="text-2xl font-bold text-white">Analysis Result: <span className="text-brand-400">{aiResult.symbol}</span></h2>
            <Link to={`/stock/${aiResult.symbol}`} className="text-sm text-brand-400 hover:text-brand-300 font-medium">View Full Details →</Link>
          </div>
          
          <div className={`glass-card p-6 border-t-4 ${
            aiDataValueType(aiResult.recommendation)
          }`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Recommendation</div>
                <div className="text-4xl font-bold text-white mb-2">{aiResult.recommendation}</div>
                <p className="text-gray-400 mb-6">Investment Horizon: <strong className="text-gray-200">{aiResult.horizon}</strong></p>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">AI Confidence Score</span>
                    <span className="font-bold text-white">{aiResult.confidence}/100</span>
                  </div>
                  <div className="w-full bg-surface-900 rounded-full h-2">
                    <div 
                      className={`h-full rounded-full ${aiResult.confidence > 60 ? 'bg-emerald-500' : aiResult.confidence < 40 ? 'bg-red-500' : 'bg-amber-500'}`}
                      style={{ width: `${aiResult.confidence}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="bg-surface-900/50 p-5 rounded-2xl border border-white/5 h-full">
                <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <Sparkles size={16} className="text-brand-400" /> Key Reasoning
                </h4>
                <ul className="space-y-3">
                  {aiResult.reasoning.map((r, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0 mt-2"></div>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-5">
              <Brain className="text-emerald-400 mb-3" size={24} />
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Fundamentals</div>
              <div className="text-2xl font-bold text-white mb-2">{aiResult.breakdown.fundamental.score}/100</div>
              <p className="text-xs text-gray-400">Based on P/E, ROE, growth stability, and debt levels.</p>
            </div>
            <div className="glass-card p-5">
              <Brain className="text-purple-400 mb-3" size={24} />
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Technical Trend</div>
              <div className="text-2xl font-bold text-white mb-2">{aiResult.breakdown.trend.score}/100</div>
              <p className="text-xs text-gray-400">Based on moving averages, relative strength, and momentum.</p>
            </div>
            <div className="glass-card p-5">
              <Brain className="text-blue-400 mb-3" size={24} />
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Social Sentiment</div>
              <div className="text-2xl font-bold text-white mb-2">{aiResult.breakdown.sentiment.score}/100</div>
              <p className="text-xs text-gray-400">Based on news impact and social media chatter volume.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper for dynamic colors
function aiDataValueType(rec) {
  if (rec === 'Strong Buy' || rec === 'Buy') return 'border-t-emerald-500 shadow-[0_-10px_30px_rgba(16,185,129,0.1)]';
  if (rec === 'Avoid' || rec === 'Sell') return 'border-t-red-500 shadow-[0_-10px_30px_rgba(239,68,68,0.1)]';
  return 'border-t-amber-500 shadow-[0_-10px_30px_rgba(245,158,11,0.1)]';
}

export default AIInsights;
