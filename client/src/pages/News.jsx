import React, { useState, useEffect } from 'react';
import { Newspaper, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { getMarketNews } from '../services/api';

const News = () => {
  const [loading, setLoading] = useState(true);
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await getMarketNews();
        setNews(res.data);
      } catch (err) {
        console.error('Error fetching market news', err);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <div className="w-12 h-12 border-4 border-surface-700 border-t-brand-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in pb-12 max-w-5xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Newspaper className="text-brand-400" size={32} /> Market News
        </h1>
        <p className="text-gray-400">Latest updates, earnings reports, and breaking alerts affecting the Indian stock market.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {news.map((item, index) => (
          <div key={item.id} className="glass-card-hover p-6 animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
            <div className="flex justify-between items-start mb-3 gap-4">
              <span className={`px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap ${
                item.sentiment === 'positive' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                item.sentiment === 'negative' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
              }`}>
                {item.sentiment.toUpperCase()}
              </span>
              <div className="text-xs text-gray-500 flex items-center gap-1 font-mono shrink-0">
                <Clock size={12} /> {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-white mb-2 leading-snug">{item.title}</h3>
            <p className="text-sm text-gray-400 line-clamp-2 mb-4">{item.summary}</p>
            
            <div className="flex justify-between items-center text-xs text-gray-400 border-t border-white/5 pt-4">
              <span className="font-medium text-gray-300">{item.source}</span>
              <span className="uppercase tracking-wider">{item.category} News</span>
            </div>
          </div>
        ))}
      </div>
      
      {news.length === 0 && (
        <div className="glass-card p-12 text-center text-gray-400">
          <Newspaper className="mx-auto mb-4 opacity-50 text-brand-400" size={48} />
          <p>No recent market news found.</p>
        </div>
      )}
    </div>
  );
};

export default News;
