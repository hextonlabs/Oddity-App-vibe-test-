import React from 'react';
import { NewsItem } from '../types';

interface NewsCardProps {
  item: NewsItem;
  delay: number;
}

const NewsCard: React.FC<NewsCardProps> = ({ item, delay }) => {
  const isHighWeirdness = item.weirdnessFactor >= 8;

  return (
    <div 
      className="group relative bg-slate-900/50 border border-slate-800 hover:border-teal-500/50 transition-all duration-500 overflow-hidden rounded-md backdrop-blur-sm"
      style={{
        animation: `fadeIn 0.5s ease-out ${delay * 0.1}s forwards`,
        opacity: 0,
      }}
    >
      {/* Weirdness Meter Background */}
      <div 
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-teal-600 to-purple-600 transition-all duration-700"
        style={{ width: `${item.weirdnessFactor * 10}%` }}
      />

      <div className="p-6 relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag, idx) => (
              <span key={idx} className="text-[10px] uppercase font-mono px-2 py-0.5 border border-slate-700 text-slate-400 rounded-sm">
                {tag}
              </span>
            ))}
          </div>
          <div className={`font-mono text-xs ${isHighWeirdness ? 'text-fuchsia-400 animate-pulse' : 'text-slate-500'}`}>
            WRD_LVL: {item.weirdnessFactor}/10
          </div>
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-slate-100 mb-3 group-hover:text-teal-300 transition-colors">
          {item.headline}
        </h2>

        <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
          {item.summary}
        </p>

        <div className="flex justify-between items-center text-xs font-mono text-slate-600 border-t border-slate-800 pt-3">
            <span>DETECTED: {item.date}</span>
            <span className="group-hover:translate-x-1 transition-transform duration-300 text-teal-500/0 group-hover:text-teal-500">
                READ_PACKET &gt;&gt;
            </span>
        </div>
      </div>
      
      {/* Hover visual noise */}
      <div className="absolute inset-0 bg-teal-500/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 mix-blend-overlay" />
    </div>
  );
};

export default NewsCard;