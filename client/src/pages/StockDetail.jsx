import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Building2, TrendingUp, TrendingDown, Clock, Activity, AlertCircle, 
  ChevronRight, Brain, Newspaper, MessageCircle, Star 
} from 'lucide-react';
import { getStock, getStockHistory, getStockFundamentals, getRecommendation, getStockNews } from '../services/api';
import { PriceChart, RevenueProfitChart } from '../components/common/StockChart';
import { motion } from 'framer-motion';

const StockDetail = () => {
  const { symbol } = useParams();
  const [loading, setLoading] = useState(true);
  const [stock, setStock] = useState(null);
  const [history, setHistory] = useState([]);
  const [fundamentals, setFundamentals] = useState(null);
  const [aiData, setAiData] = useState(null);
  const [news, setNews] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [period, setPeriod] = useState('1Y');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [stockRes, histRes, fundRes, aiRes, newsRes] = await Promise.all([
          getStock(symbol),
          getStockHistory(symbol, period),
          getStockFundamentals(symbol),
          getRecommendation(symbol),
          getStockNews(symbol)
        ]);
        setStock(stockRes.data);
        setHistory(histRes.data);
        setFundamentals(fundRes.data);
        setAiData(aiRes.data);
        setNews(newsRes.data.slice(0, 5));
      } catch (err) {
        console.error('Error fetching stock details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [symbol, period]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <div className="w-12 h-12 border-4 border-surface-700 border-t-brand-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!stock) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[70vh] text-center">
        <AlertCircle size={48} className="text-red-400 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Stock Not Found</h2>
        <p className="text-gray-400 mb-6">We couldn't find data for "{symbol}".</p>
        <Link to="/" className="btn-primary">Return to Dashboard</Link>
      </div>
    );
  }

  const isPositive = stock.changePercent >= 0;

  // Combine fundamentals data for chart
  const fundChartData = fundamentals ? fundamentals.revenue.map((r, i) => ({
    year: r.year,
    revenue: r.value,
    profit: fundamentals.profit[i].value
  })) : [];

  return (
    <div className="page-container animate-fade-in pb-12">
      {/* Header Section */}
      <div className="glass-card p-6 mb-6">
        <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6">
          <div className="flex gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-surface-700 to-surface-800 border border-white/10 flex items-center justify-center shadow-inner shrink-0 text-2xl font-bold text-brand-400">
              {stock.symbol.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{stock.name}</h1>
                <span className="px-2 py-1 rounded bg-surface-700 text-xs font-mono font-medium text-gray-300 border border-white/5">{stock.symbol}</span>
                <span className="px-2 py-1 rounded bg-surface-700 text-xs font-medium text-gray-300 border border-white/5">{stock.exchange}</span>
              </div>
              <p className="text-sm text-gray-400 flex items-center gap-2">
                <Building2 size={14} /> {stock.sector} • {stock.industry} • {stock.capCategory}
              </p>
            </div>
          </div>
          
          <div className="flex flex-col items-start lg:items-end">
            <div className="flex items-end gap-3 mb-1 cursor-pointer group">
              <span className="text-4xl sm:text-5xl font-mono font-bold text-white tracking-tight">₹{stock.price.toFixed(2)}</span>
            </div>
            <div className={`flex items-center gap-1.5 font-mono font-bold text-lg ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
              {isPositive ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
              {isPositive ? '+' : ''}₹{Math.abs(stock.change).toFixed(2)} ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
            </div>
            <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              <Clock size={12} /> As of {new Date().toLocaleTimeString('en-US', {hour: '2-digit', minute:'2-digit'})} IST
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap gap-3">
          <button className="btn-primary py-2 px-6 flex items-center gap-2">
            <Star size={18} /> Add to Watchlist
          </button>
          
          {aiData && (
            <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 font-semibold ${
              aiData.recommendation === 'Strong Buy' || aiData.recommendation === 'Buy' 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                : aiData.recommendation === 'Avoid' || aiData.recommendation === 'Sell'
                  ? 'bg-red-500/10 border-red-500/20 text-red-400'
                  : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
            }`}>
              <Brain size={18} />
              AI Rating: {aiData.recommendation}
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 mb-6 border-b border-white/10 pb-1 custom-scrollbar">
        {[
          { id: 'overview', label: 'Overview', icon: Activity },
          { id: 'fundamentals', label: 'Fundamentals', icon: Building2 },
          { id: 'ai', label: 'AI Analysis', icon: Brain },
          { id: 'news', label: 'News & Sentiment', icon: Newspaper },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-t-lg transition-all border-b-2 whitespace-nowrap ${
              activeTab === tab.id
                ? 'text-brand-400 border-brand-500 bg-brand-500/5'
                : 'text-gray-400 border-transparent hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <tab.icon size={16} /> {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="animate-slide-up">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Chart Section */}
              <div className="glass-card p-5">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-semibold text-white">Price History</h3>
                  <div className="flex gap-1 bg-surface-900 overflow-hidden rounded-lg p-0.5 border border-white/5">
                    {['1W', '1M', '3M', '6M', '1Y', '5Y'].map(p => (
                      <button
                        key={p}
                        onClick={() => setPeriod(p)}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                          period === p 
                            ? 'bg-surface-700 text-white shadow-sm' 
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <PriceChart data={history} color={isPositive ? '#10b981' : '#ef4444'} />
              </div>
            </div>

            <div className="space-y-6">
              {/* Key Metrics */}
              <div className="glass-card p-5">
                <h3 className="font-semibold text-white mb-4">Key Metrics</h3>
                <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Market Cap</div>
                    <div className="font-mono text-gray-200 font-medium">₹{(stock.marketCap / 100000).toFixed(2)}L Cr</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">P/E Ratio</div>
                    <div className="font-mono text-gray-200 font-medium">{stock.pe}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Dividend Yield</div>
                    <div className="font-mono text-gray-200 font-medium">{stock.dividendYield}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">EPS (TTM)</div>
                    <div className="font-mono text-gray-200 font-medium">₹{stock.eps}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">ROE</div>
                    <div className="font-mono text-gray-200 font-medium">{stock.roe}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Debt to Equity</div>
                    <div className="font-mono text-gray-200 font-medium">{stock.debtToEquity}</div>
                  </div>
                </div>
              </div>

              {/* 52 Week Range */}
              <div className="glass-card p-5">
                <h3 className="font-semibold text-white mb-4">52 Week Range</h3>
                <div className="flex justify-between text-xs text-gray-400 mb-2 font-mono">
                  <span>₹{stock.week52Low.toFixed(2)}</span>
                  <span>₹{stock.week52High.toFixed(2)}</span>
                </div>
                <div className="relative w-full h-2 bg-surface-900 rounded-full overflow-hidden mb-2">
                  <div className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-red-500 via-yellow-500 to-emerald-500 w-full opacity-50"></div>
                  <div 
                    className="absolute top-0 bottom-0 w-1.5 bg-white rounded-full shadow-[0_0_5px_rgba(255,255,255,0.8)] z-10 -ml-[1px]"
                    style={{ left: `${((stock.price - stock.week52Low) / (stock.week52High - stock.week52Low)) * 100}%` }}
                  ></div>
                </div>
                <div className="text-center text-xs text-gray-500 mt-2">
                  Current price is {(((stock.price - stock.week52Low) / (stock.week52High - stock.week52Low)) * 100).toFixed(1)}% above 52W low
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FUNDAMENTALS TAB */}
        {activeTab === 'fundamentals' && fundamentals && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-5">
              <h3 className="font-semibold text-white mb-6">Revenue & Profit (5 Years)</h3>
              <RevenueProfitChart data={fundChartData} />
            </div>
            
            <div className="space-y-6">
              <div className="glass-card p-5 border-emerald-500/20">
                <h3 className="font-semibold text-emerald-400 flex items-center gap-2 mb-4">
                  <TrendingUp size={18} /> Key Strengths
                </h3>
                <ul className="space-y-2">
                  {fundamentals.strengths.map((str, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></div>
                      {str}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card p-5 border-red-500/20">
                <h3 className="font-semibold text-red-400 flex items-center gap-2 mb-4">
                  <TrendingDown size={18} /> Weaknesses & Risks
                </h3>
                <ul className="space-y-2">
                  {fundamentals.weaknesses.map((wk, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"></div>
                      {wk}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* AI INSIGHTS TAB */}
        {activeTab === 'ai' && aiData && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className={`glass-card p-6 border-t-4 ${
              aiData.recommendation === 'Strong Buy' || aiData.recommendation === 'Buy' ? 'border-t-emerald-500' :
              aiData.recommendation === 'Avoid' || aiData.recommendation === 'Sell' ? 'border-t-red-500' : 'border-t-amber-500'
            }`}>
              <div className="flex flex-col md:flex-row items-center gap-8 border-b border-white/10 pb-6 mb-6">
                
                {/* Confidence Gauge */}
                <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                    <motion.circle 
                      cx="50" cy="50" r="45" fill="none" 
                      stroke={aiData.compositeScore > 60 ? '#10b981' : aiData.compositeScore < 40 ? '#ef4444' : '#f59e0b'}
                      strokeWidth="8" strokeDasharray={`${aiData.confidence * 2.827} 282.7`}
                      initial={{ strokeDasharray: "0 282.7" }}
                      animate={{ strokeDasharray: `${aiData.confidence * 2.827} 282.7` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-bold text-white">{aiData.confidence}%</span>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider">Confidence</span>
                  </div>
                </div>

                <div className="text-center md:text-left flex-1">
                  <h2 className="text-3xl font-bold text-white mb-2">{aiData.recommendation}</h2>
                  <p className="text-gray-400 mb-4">Investment Horizon: <strong className="text-gray-200">{aiData.horizon}</strong></p>
                  <div className="bg-surface-800 p-4 rounded-xl border border-white/5 inline-block w-full">
                    <h4 className="text-sm font-semibold text-brand-300 mb-2 flex items-center gap-2 justify-center md:justify-start">
                      <Brain size={16} /> AI Rationale
                    </h4>
                    <ul className="text-sm text-gray-300 space-y-1 text-left list-disc pl-4">
                      {aiData.reasoning.slice(0, 3).map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-surface-900/50 p-4 rounded-xl text-center">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Fundamentals Score</div>
                  <div className="text-2xl font-bold text-white">{aiData.breakdown.fundamental.score}/100</div>
                  <div className="text-xs text-brand-400 mt-1">Weight: {aiData.breakdown.fundamental.weight}</div>
                </div>
                <div className="bg-surface-900/50 p-4 rounded-xl text-center">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Trend Score</div>
                  <div className="text-2xl font-bold text-white">{aiData.breakdown.trend.score}/100</div>
                  <div className="text-xs text-brand-400 mt-1">Weight: {aiData.breakdown.trend.weight}</div>
                </div>
                <div className="bg-surface-900/50 p-4 rounded-xl text-center">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Sentiment Score</div>
                  <div className="text-2xl font-bold text-white">{aiData.breakdown.sentiment.score}/100</div>
                  <div className="text-xs text-brand-400 mt-1">Weight: {aiData.breakdown.sentiment.weight}</div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-start gap-3">
              <AlertCircle className="text-amber-400 shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-gray-300 leading-relaxed">
                <strong className="text-amber-400">Disclaimer:</strong> {aiData.disclaimer}
              </p>
            </div>
          </div>
        )}

        {/* NEWS TAB */}
        {activeTab === 'news' && (
          <div className="glass-card p-0 overflow-hidden max-w-4xl mx-auto">
            <div className="px-6 py-4 border-b border-white/5 bg-surface-800/50">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <Newspaper size={18} className="text-brand-400" /> Latest News & Catalysts
              </h3>
            </div>
            <div className="divide-y divide-white/5">
              {news.map((item) => (
                <div key={item.id} className="p-6 hover:bg-white/5 transition-colors">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h4 className="font-medium text-white text-lg leading-snug">{item.title}</h4>
                    <span className={`shrink-0 ${item.sentiment === 'positive' ? 'badge-green' : item.sentiment === 'negative' ? 'badge-red' : 'badge-yellow'}`}>
                      {item.sentiment === 'positive' ? 'Bullish' : item.sentiment === 'negative' ? 'Bearish' : 'Neutral'}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-3">{item.summary}</p>
                  <div className="flex items-center gap-3 text-xs font-mono text-gray-500">
                    <span>{item.source}</span>
                    <span>•</span>
                    <span>{new Date(item.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StockDetail;
