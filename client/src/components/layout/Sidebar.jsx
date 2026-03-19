import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, LineChart, BookOpen, Brain, Newspaper, MessageCircle, Star, Scale, Info } from 'lucide-react';
import { getIndices } from '../../services/api';

const Sidebar = ({ isOpen, setOpen }) => {
  const [indices, setIndices] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const fetchIndices = async () => {
      try {
        const res = await getIndices();
        setIndices(res.data);
      } catch (err) {
        console.error('Failed to fetch indices');
      }
    };
    fetchIndices();
  }, []);

  const navLinks = [
    { path: '/', name: 'Dashboard', icon: Home },
    { path: '/explore', name: 'Explore Markets', icon: LineChart },
    { path: '/ai-insights', name: 'AI Insights', icon: Brain },
    { path: '/news', name: 'News & Alerts', icon: Newspaper },
    { path: '/sentiment', name: 'Social Sentiment', icon: MessageCircle },
    { path: '/watchlist', name: 'My Watchlist', icon: Star },
    // { path: '/compare', name: 'Compare', icon: Scale },
  ];

  const NavItem = ({ path, name, icon: Icon }) => {
    const isActive = location.pathname === path || (path !== '/' && location.pathname.startsWith(path));
    
    return (
      <NavLink
        to={path}
        onClick={() => { if (window.innerWidth < 1024) setOpen(false); }}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative ${
          isActive 
            ? 'bg-gradient-to-r from-brand-500/10 to-purple-500/5 text-brand-400 border border-brand-500/20 shadow-sm' 
            : 'text-gray-400 hover:text-gray-100 hover:bg-white/5'
        }`}
      >
        {isActive && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-500 rounded-r-full shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
        )}
        <Icon size={20} className={isActive ? 'text-brand-400 stroke-[2.5px]' : 'group-hover:scale-110 transition-transform'} />
        <span className="font-medium text-sm whitespace-nowrap">{name}</span>
      </NavLink>
    );
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={() => setOpen(false)}
        />
      )}

      <aside 
        className={`fixed top-16 bottom-0 left-0 w-64 bg-surface-900/95 backdrop-blur-3xl border-r border-white/5 z-40 transition-transform duration-300 ease-in-out flex flex-col overflow-hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-2 custom-scrollbar">
          <div className="mb-2 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Main Menu</div>
          {navLinks.map((link) => <NavItem key={link.path} {...link} />)}

          {/* Mini Indices Widget */}
          <div className="mt-8 mb-4 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Market Live</div>
          
          <div className="px-3 flex flex-col gap-3">
            {indices && Object.values(indices).slice(0, 3).map((idx, i) => (
              <div key={i} className="glass-card p-3 rounded-xl border border-white/5 bg-surface-800/30 group hover:border-white/10 transition-colors">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-medium text-gray-300">{idx.name}</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${idx.changePercent >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                    {idx.changePercent >= 0 ? '+' : ''}{idx.changePercent.toFixed(2)}%
                  </span>
                </div>
                <div className="font-mono font-medium tracking-tight text-white flex justify-between items-baseline">
                  <span>{idx.value.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-brand-500/5 border border-brand-500/10">
            <Info size={16} className="text-brand-400 mt-0.5 shrink-0" />
            <p className="text-[10px] text-gray-400 leading-tight">
              Data is delayed by 15 mins. Predictions are AI-generated and not financial advice.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
