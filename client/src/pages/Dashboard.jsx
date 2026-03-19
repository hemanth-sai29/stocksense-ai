import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown, Activity, DollarSign, PieChart, ArrowUpRight, Brain } from 'lucide-react';
import { getStocks, getGainers, getLosers, getSectors } from '../services/api';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stocks, setStocks] = useState([]);
  const [gainers, setGainers] = useState([]);
  const [losers, setLosers] = useState([]);
  const [sectors, setSectors] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [stocksRes, gainersRes, losersRes, sectorsRes] = await Promise.all([
          getStocks(), getGainers(), getLosers(), getSectors()
        ]);
        setStocks(stocksRes.data);
        setGainers(gainersRes.data);
        setLosers(losersRes.data);
        setSectors(sectorsRes.data);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-surface-700 border-t-brand-500 rounded-full animate-spin"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Activity className="text-brand-400" size={20} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in pb-12">
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-2">
            Market Dashboard
          </h1>
          <p className="text-gray-400 flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Live market updates
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/ai-insights" className="btn-primary py-2 text-sm flex items-center gap-2">
            <Brain size={18} /> Get AI Insights
          </Link>
        </div>
      </header>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="stat-card">
          <div className="text-sm font-medium text-gray-400 mb-1 flex items-center gap-2">
            <DollarSign size={16} className="text-brand-400" />
            Total Market Cap
          </div>
          <div className="text-2xl font-bold text-white mb-1">₹3,45.6T</div>
          <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1 bg-emerald-500/10 w-fit px-2 py-0.5 rounded-full">
            <TrendingUp size={12} /> +1.24%
          </div>
        </div>
        
        <div className="stat-card">
          <div className="text-sm font-medium text-gray-400 mb-1 flex items-center gap-2">
            <Activity size={16} className="text-purple-400" />
            Market Breadth
          </div>
          <div className="text-2xl font-bold text-white mb-1">1,204 : 856</div>
          <div className="text-xs font-semibold text-gray-400 flex items-center gap-1">
            Advances : Declines
          </div>
        </div>

        <div className="stat-card">
          <div className="text-sm font-medium text-gray-400 mb-1 flex items-center gap-2">
            <PieChart size={16} className="text-amber-400" />
            Top Sector
          </div>
          <div className="text-2xl font-semibold text-white mb-1 truncate">IT Services</div>
          <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1 bg-emerald-500/10 w-fit px-2 py-0.5 rounded-full">
            <TrendingUp size={12} /> +2.15%
          </div>
        </div>

        <div className="stat-card bg-gradient-to-br from-brand-900/40 to-surface-800 border-brand-500/20">
          <div className="text-sm font-medium text-brand-300 mb-1 flex justify-between items-center">
            AI Market Sentiment
            <Brain size={16} className="text-brand-400" />
          </div>
          <div className="text-2xl font-bold text-white mb-2">Bullish</div>
          <div className="w-full bg-surface-900 rounded-full h-1.5 overflow-hidden">
            <div className="bg-gradient-to-r from-brand-500 to-emerald-500 h-full rounded-full w-[72%]"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gainers & Losers */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-0 overflow-hidden">
            <div className="px-5 py-4 border-b border-white/5 flex justify-between items-center bg-surface-800/50">
              <h2 className="font-semibold text-lg text-white flex items-center gap-2">
                <TrendingUp className="text-emerald-400" size={20} /> Top Gainers
              </h2>
            </div>
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-surface-900/30 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    <th className="px-5 py-3 font-medium">Company</th>
                    <th className="px-5 py-3 font-medium text-right">Price</th>
                    <th className="px-5 py-3 font-medium text-right">Change</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {gainers.map((stock) => (
                    <tr key={stock.symbol} className="hover:bg-white/5 transition-colors group">
                      <td className="px-5 py-4">
                        <div className="flex flex-col border-l-2 border-emerald-500 pl-3">
                          <span className="font-bold text-white">{stock.symbol}</span>
                          <span className="text-xs text-gray-400 truncate max-w-[150px]">{stock.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span className="font-mono font-medium text-gray-200">₹{stock.price.toFixed(2)}</span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span className="inline-flex items-center gap-1 badge-green font-mono">
                          +{stock.changePercent.toFixed(2)}%
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link to={`/stock/${stock.symbol}`} className="p-1.5 rounded-lg bg-white/5 text-gray-400 hover:bg-brand-500 hover:text-white transition-all inline-block opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0">
                          <ArrowUpRight size={16} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-card p-0 overflow-hidden">
            <div className="px-5 py-4 border-b border-white/5 flex justify-between items-center bg-surface-800/50">
              <h2 className="font-semibold text-lg text-white flex items-center gap-2">
                <TrendingDown className="text-red-400" size={20} /> Top Losers
              </h2>
            </div>
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-surface-900/30 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    <th className="px-5 py-3 font-medium">Company</th>
                    <th className="px-5 py-3 font-medium text-right">Price</th>
                    <th className="px-5 py-3 font-medium text-right">Change</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {losers.map((stock) => (
                    <tr key={stock.symbol} className="hover:bg-white/5 transition-colors group">
                      <td className="px-5 py-4">
                        <div className="flex flex-col border-l-2 border-red-500 pl-3">
                          <span className="font-bold text-white">{stock.symbol}</span>
                          <span className="text-xs text-gray-400 truncate max-w-[150px]">{stock.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span className="font-mono font-medium text-gray-200">₹{stock.price.toFixed(2)}</span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span className="inline-flex items-center gap-1 badge-red font-mono">
                          {stock.changePercent.toFixed(2)}%
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link to={`/stock/${stock.symbol}`} className="p-1.5 rounded-lg bg-white/5 text-gray-400 hover:bg-brand-500 hover:text-white transition-all inline-block opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0">
                          <ArrowUpRight size={16} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sectors Performance */}
        <div className="lg:col-span-1">
          <div className="glass-card h-full flex flex-col">
            <div className="px-5 py-4 border-b border-white/5 bg-surface-800/50">
              <h2 className="font-semibold text-lg text-white flex items-center gap-2">
                <PieChart className="text-brand-400" size={20} /> Sector Heatmap
              </h2>
            </div>
            <div className="p-5 flex-1 flex flex-col gap-3">
              {sectors.map((sector) => (
                <div key={sector.name} className="flex flex-col gap-1.5 group p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{sector.name}</span>
                    <span className={`text-xs font-mono font-bold ${sector.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {sector.change >= 0 ? '+' : ''}{sector.change.toFixed(2)}%
                    </span>
                  </div>
                  <div className="w-full bg-surface-900 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${sector.change >= 0 ? 'bg-gradient-to-r from-emerald-600 to-emerald-400' : 'bg-gradient-to-r from-red-600 to-red-400'}`}
                      style={{ width: `${Math.min(Math.abs(sector.change) * 20 + 20, 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-5 border-t border-white/5 pt-4 text-center">
              <Link to="/explore" className="text-brand-400 text-sm font-medium hover:text-brand-300 transition-colors inline-flex items-center gap-1">
                View detailed sector analysis <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
