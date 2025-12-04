import React, { useState, useEffect } from 'react';

const GlitchHeader: React.FC = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.9) {
        setOffset({
          x: (Math.random() - 0.5) * 5,
          y: (Math.random() - 0.5) * 2,
        });
        setTimeout(() => setOffset({ x: 0, y: 0 }), 100);
      }
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative py-8 text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-teal-900/10 to-transparent pointer-events-none" />
      <h1 
        className="text-5xl md:text-7xl font-bold font-mono tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-purple-400 to-fuchsia-400 relative z-10"
        style={{
            textShadow: `${offset.x}px ${offset.y}px 0px rgba(0, 255, 255, 0.5), ${-offset.x}px ${-offset.y}px 0px rgba(255, 0, 255, 0.5)`
        }}
      >
        ODDITY.AI
      </h1>
      <p className="mt-2 text-teal-200/60 font-mono text-sm uppercase tracking-widest">
        Anomaly Detection // Active
      </p>
    </div>
  );
};

export default GlitchHeader;