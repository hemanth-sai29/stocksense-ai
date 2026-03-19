import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Bell, Menu, X, Settings, LogOut, User as UserIcon, Moon, Sun, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { searchStocks } from '../../services/api';

const Navbar = ({ onMenuClick }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (searchQuery.length > 1) {
        try {
          const res = await searchStocks(searchQuery);
          setSearchResults(res.data.slice(0, 5));
          setIsSearchOpen(true);
        } catch (error) {
          console.error('Search failed', error);
        }
      } else {
        setSearchResults([]);
        setIsSearchOpen(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const handleSearchSelect = (symbol) => {
    setSearchQuery('');
    setIsSearchOpen(false);
    navigate(`/stock/${symbol}`);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-surface-900/80 backdrop-blur-xl border-b border-white/10 z-50 transition-colors duration-300">
      <div className="max-w-[1440px] mx-auto px-4 h-full flex items-center justify-between gap-4">
        
        {/* Logo & Mobile Menu */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-white/5 lg:hidden text-gray-300 hover:text-white transition-colors"
          >
            <Menu size={24} />
          </button>
          
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-brand-500/25 relative overflow-hidden">
              <TrendingUp size={20} className="text-white relative z-10" />
            </div>
            <span className="text-xl font-bold tracking-tight hidden sm:block bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent group-hover:to-white transition-colors">
              StockSense<span className="text-brand-400">AI</span>
            </span>
          </Link>
        </div>

        {/* Global Search */}
        <div className="flex-1 max-w-xl relative hidden md:block">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-500 group-focus-within:text-brand-400 transition-colors" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stocks, sectors..."
              className="w-full pl-10 pr-4 py-2 bg-surface-800/50 border border-white/5 rounded-xl text-gray-200 placeholder-gray-500 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 transition-all shadow-inner"
            />
          </div>

          {/* Search Dropdown */}
          {isSearchOpen && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-surface-800 border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 animate-fade-in backdrop-blur-xl">
              {searchResults.map((result) => (
                <button
                  key={result.symbol}
                  onClick={() => handleSearchSelect(result.symbol)}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-white/5 last:border-0 text-left"
                >
                  <div>
                    <div className="font-semibold text-white">{result.symbol}</div>
                    <div className="text-xs text-gray-400 truncate max-w-[200px]">{result.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-sm text-gray-200">₹{result.price.toFixed(2)}</div>
                    <div className={`text-xs font-semibold ${result.changePercent >= 0 ? 'text-positive' : 'text-negative'}`}>
                      {result.changePercent >= 0 ? '+' : ''}{result.changePercent.toFixed(2)}%
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-white/5 text-gray-400 hover:text-brand-400 transition-colors"
            title="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button className="p-2 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors relative hidden sm:block">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-surface-900"></span>
          </button>

          {isAuthenticated ? (
            <div className="relative">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 p-1.5 pr-3 rounded-full hover:bg-white/5 border border-white/5 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white font-semibold shadow-inner">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <span className="text-sm font-medium hidden lg:block text-gray-200">{user?.name?.split(' ')[0]}</span>
              </button>

              {isProfileOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-surface-800 border border-white/10 rounded-xl shadow-2xl py-1 z-50 animate-scale-in origin-top-right">
                  <div className="px-4 py-2 border-b border-white/5 mb-1 text-sm">
                    <p className="text-white font-medium truncate">{user?.name}</p>
                    <p className="text-gray-400 truncate">{user?.email}</p>
                  </div>
                  <Link to="/settings" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                    <Settings size={16} /> Optional Settings
                  </Link>
                  <button 
                    onClick={() => { logout(); setIsProfileOpen(false); }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors mt-1"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-sm font-medium text-gray-300 hover:text-white hidden sm:block transition-colors">Log In</Link>
              <Link to="/register" className="btn-primary py-1.5 px-4 text-sm whitespace-nowrap">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
