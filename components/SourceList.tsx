import React from 'react';
import { Source } from '../types';

interface SourceListProps {
  sources: Source[];
}

const SourceList: React.FC<SourceListProps> = ({ sources }) => {
  if (sources.length === 0) return null;

  return (
    <div className="mt-12 border-t border-slate-800 pt-6 animate-pulse-slow">
      <h3 className="text-xs font-mono text-slate-500 mb-4 uppercase tracking-widest">
        Intercepted Signals (Sources)
      </h3>
      <div className="flex flex-wrap gap-3">
        {sources.map((source, idx) => (
          <a
            key={idx}
            href={source.uri}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-xs text-teal-600/80 hover:text-teal-400 bg-slate-900/80 px-3 py-2 rounded border border-slate-800 hover:border-teal-900 transition-all truncate max-w-[200px] md:max-w-[300px]"
          >
            <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-ping" />
            <span className="truncate">{source.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default SourceList;