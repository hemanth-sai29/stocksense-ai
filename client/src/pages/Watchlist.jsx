import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, TrendingUp, TrendingDown, ArrowUpRight, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// For the mock version, we'll implement a local-storage based watchlist
// since the Express backend requires JWT auth which is mocked in this view.
const Watchlist = () => {
  const { isAuthenticated } = useAuth();
  const [watchlist, setWatchlist] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    // Load local watchlist for demo purposes
    const local = JSON.parse(localStorage.getItem('stocksense_local_watchlist') || '[]');
    setWatchlist(local);
  }, []);

  const removeFromWatchlist = (symbol) => {
    const updated = watchlist.filter(s => s.symbol !== symbol);
    setWatchlist(updated);
    localStorage.setItem('stocksense_local_watchlist', JSON.stringify(updated));
  };

  const handleAddDemo = (e) => {
    e.preventDefault();
    if (query.trim().length > 0) {
      const newStock = { 
        symbol: query.toUpperCase(), 
        name: 'Added for Demo',
        price: 1540.20 + (Math.random() * 500),
        change: Math.random() * 40 - 20,
        changePercent: Math.random() * 4 - 2
      };
      
      if (!watchlist.find(s => s.symbol === newStock.symbol)) {
        const updated = [...watchlist, newStock];
        setWatchlist(updated);
        localStorage.setItem('stocksense_local_watchlist', JSON.stringify(updated));
        setQuery('');
      }
    }
  };

  return (
    <div className="page-container animate-fade-in pb-12 max-w-5xl mx-auto">
      <header className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Star className="text-brand-400 fill-brand-400/20" size={32} /> My Watchlist
          </h1>
          <p className="text-gray-400">Track your favorite stocks and monitor their performance.</p>
        </div>
        
        <form onSubmit={handleAddDemo} className="relative">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Add symbol (e.g., RELIANCE)" 
            className="w-full sm:w-64 bg-surface-800 border border-white/10 rounded-xl py-2 pl-4 pr-10 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500/50 text-sm"
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-brand-400 transition-colors">
            <Search size={16} />
          </button>
        </form>
      </header>

      {!isAuthenticated && (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-6 text-amber-400 text-sm flex items-center justify-between">
          <span>You are using a local watchlist. Sign in to sync across devices. (Note: Auth is disabled in this demo).</span>
          <Link to="/login" className="font-semibold underline">Sign In</Link>
        </div>
      )}

      {watchlist.length > 0 ? (
        <div className="glass-card p-0 overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-surface-900/30 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  <th className="px-6 py-4 font-medium">Symbol</th>
                  <th className="px-6 py-4 font-medium text-right">Last Price</th>
                  <th className="px-6 py-4 font-medium text-right">Change</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {watchlist.map((stock) => {
                  const isPositive = stock.changePercent >= 0;
                  return (
                    <tr key={stock.symbol} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4">
                        <Link to={`/stock/${stock.symbol}`} className="font-bold text-white hover:text-brand-400 transition-colors flex flex-col">
                          <span>{stock.symbol}</span>
                          <span className="text-xs text-gray-500 font-normal mt-0.5">{stock.name}</span>
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-mono font-medium text-gray-200">₹{stock.price.toFixed(2)}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className={`inline-flex items-center gap-1 font-mono text-sm ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                          {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link to={`/stock/${stock.symbol}`} className="p-2 rounded-lg bg-surface-800 text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                            <ArrowUpRight size={16} />
                          </Link>
                          <button 
                            onClick={() => removeFromWatchlist(stock.symbol)}
                            className="p-2 rounded-lg bg-surface-800 text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="glass-card p-12 text-center">
          <Star className="mx-auto mb-4 text-gray-600 fill-gray-600/20" size={48} />
          <h3 className="text-xl font-semibold text-white mb-2">Your watchlist is empty</h3>
          <p className="text-gray-400 mb-6 max-w-sm mx-auto">Keep track of stocks you're interested in by adding them to your personal watchlist.</p>
          <button 
            onClick={() => document.querySelector('input').focus()}
            className="btn-primary"
          >
            Add a Stock
          </button>
        </div>
      )}
    </div>
  );
};

export default Watchlist;
