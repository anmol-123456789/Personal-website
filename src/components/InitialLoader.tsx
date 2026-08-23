import React, { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';

interface InitialLoaderProps {
  name: string;
  onFinish?: () => void;
}

export const InitialLoader: React.FC<InitialLoaderProps> = ({ name }) => {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Increment smoothly
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoaded(true), 150);
          setTimeout(() => setShouldRender(false), 650);
          return 100;
        }
        const nextStep = prev + Math.floor(Math.random() * 25) + 15;
        return nextStep > 100 ? 100 : nextStep;
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] text-white transition-opacity duration-500 ease-out ${
        isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-sm px-6 flex flex-col items-center">
        {/* Terminal / Code Icon Header */}
        <div className="w-12 h-12 rounded-lg bg-[#141414] border border-white/10 flex items-center justify-center mb-6 shadow-2xl">
          <Terminal className="w-5 h-5 text-white/80 animate-pulse" />
        </div>

        {/* Minimal Monospace Title */}
        <div className="text-center space-y-1 mb-8">
          <div className="text-[11px] font-mono-code uppercase tracking-[0.3em] text-white/40">
            Portfolio & Radar v2.0
          </div>
          <h1 className="text-2xl font-serif-display font-light text-white tracking-wide">
            {name || 'Adarsh'}
          </h1>
          <div className="text-[10px] font-mono-code text-white/50 tracking-wider">
            St. Thomas College of Engg. Kannur · CSE '29
          </div>
        </div>

        {/* Loading Bar */}
        <div className="w-full bg-white/10 h-[2px] rounded-full overflow-hidden mb-3">
          <div
            className="bg-white h-full transition-all duration-100 ease-out shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status Percentage */}
        <div className="w-full flex items-center justify-between text-[10px] font-mono-code text-white/40 uppercase tracking-widest">
          <span>Initializing environment</span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
};
