import React, { useState, useEffect } from 'react';
import GlitchHeader from './components/GlitchHeader';
import NewsCard from './components/NewsCard';
import SourceList from './components/SourceList';
import { fetchStrangeNews } from './services/geminiService';
import { NewsItem, Source } from './types';

function App() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [sources, setSources] = useState<Source[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchStrangeNews();
      setNews(data.news);
      setSources(data.sources);
    } catch (err) {
      setError("Connection to Neural Net Failed. Please try re-establishing uplink.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="min-h-screen pb-20 px-4 md:px-8 max-w-7xl mx-auto relative z-10 selection:bg-teal-500/30 selection:text-teal-200">
      
      <GlitchHeader />

      {/* Controls */}
      <div className="flex justify-center mb-12">
        <button
          onClick={loadData}
          disabled={loading}
          className="relative group overflow-hidden bg-slate-900 text-teal-400 font-mono text-sm px-8 py-3 rounded border border-teal-900 hover:border-teal-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="relative z-10 flex items-center gap-2">
             {loading ? 'SCANNING_WEB...' : 'REFRESH_FEED'}
             {!loading && <span className="block w-2 h-2 bg-teal-500 rounded-full" />}
          </span>
          <div className="absolute inset-0 bg-teal-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        </button>
      </div>

      {/* Error State */}
      {error && (
        <div className="border border-red-900/50 bg-red-950/20 text-red-400 p-6 rounded text-center font-mono mb-8 backdrop-blur-md">
          <p>[ERROR_CODE_500]: {error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-64 bg-slate-900/30 rounded border border-slate-800 animate-pulse flex items-center justify-center">
                <span className="font-mono text-slate-700 text-xs">DECODING_DATA_PACKET_{i}</span>
            </div>
          ))}
        </div>
      )}

      {/* Empty State (Success but no items parsed) */}
      {!loading && !error && news.length === 0 && (
        <div className="text-center text-slate-500 font-mono mt-10">
          <p>NO ANOMALIES DETECTED IN CURRENT SECTOR.</p>
          <p className="text-xs mt-2 opacity-50">Try refreshing to scan deeper.</p>
        </div>
      )}

      {/* Grid */}
      {!loading && !error && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item, index) => (
              <NewsCard key={item.id} item={item} delay={index} />
            ))}
          </div>
          
          <SourceList sources={sources} />
        </>
      )}

      {/* Footer Decoration */}
      <div className="fixed bottom-4 left-4 text-[10px] font-mono text-slate-700 pointer-events-none hidden md:block">
        SYS_STATUS: ONLINE<br/>
        V.2.5.FLASH
      </div>
      <div className="fixed bottom-4 right-4 text-[10px] font-mono text-slate-700 pointer-events-none hidden md:block">
        SECURE_CONN_ESTABLISHED
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default App;