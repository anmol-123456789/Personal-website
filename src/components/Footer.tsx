import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { Heart, Compass, MapPin, Clock, ArrowUp } from 'lucide-react';

interface FooterProps {
  profile: UserProfile;
  onOpenCommandPalette: () => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onOpenCommandPalette }) => {
  const [kannurTime, setKannurTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setKannurTime(new Date().toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 bg-[#080808] text-white/50 font-sans-body border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-10 border-b border-white/5">
          <div>
            <div className="flex items-center gap-3 text-lg font-light text-white font-serif-display">
              <span>{profile.name}</span>
              <span className="text-white/20 font-normal">·</span>
              <span className="text-xs font-mono-code text-white/60">{profile.degree}</span>
            </div>
            <p className="text-xs text-white/40 mt-1 max-w-md font-light">
              {profile.college} · {profile.batch}
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2 text-xs font-mono-code">
            <div className="flex items-center gap-3 text-white/70">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>Kannur, Kerala</span>
              </span>
              <span className="text-white/20">|</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>{kannurTime || 'IST (UTC+5:30)'}</span>
              </span>
            </div>
            <div className="text-[11px] text-white/40">
              Press <kbd className="px-2 py-0.5 rounded bg-white/10 text-white font-mono-code">⌘K</kbd> for Command Palette
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40 font-light">
          <div>
            Pure editorial precision · Built with zero tech clutter.
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={onOpenCommandPalette}
              className="hover:text-white transition cursor-pointer uppercase tracking-wider text-[11px] font-mono-code"
            >
              Command Palette
            </button>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 hover:text-white transition cursor-pointer uppercase tracking-wider text-[11px] font-mono-code"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
