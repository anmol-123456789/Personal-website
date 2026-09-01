import React from 'react';
import { UserProfile } from '../types';
import { Clock, Book, Code2, Compass, School, Target, Sparkles, Sliders } from 'lucide-react';
import { isAdmin } from '../utils/admin';

interface NowSectionProps {
  profile: UserProfile;
  onOpenCustomizer: () => void;
}

export const NowSection: React.FC<NowSectionProps> = ({ profile, onOpenCustomizer }) => {
  const showAdmin = isAdmin();

  return (
    <section id="now" className="py-16 sm:py-24 border-b border-white/5 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-code text-white/40 uppercase tracking-[0.25em] mb-2">
              <Clock className="w-3.5 h-3.5" />
              <span>Sequence 05 · The /now Protocol</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white font-serif-display">
              What I’m Doing Now
            </h2>
            <p className="mt-2 text-sm text-white/60 max-w-xl font-light font-sans-body">
              Inspired by Derek Sivers' /now page movement. A quick pulse on my active focus, reading list, and college life.
            </p>
          </div>

          {showAdmin && (
            <button
              onClick={onOpenCustomizer}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium bg-[#141414] hover:bg-white hover:text-black text-white/80 transition border border-white/10 hover:border-white cursor-pointer w-fit"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Update Now State</span>
            </button>
          )}
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: Currently Reading */}
          <div className="p-6 rounded-xl bg-[#0F0F0F] border border-white/5 hover:border-white/20 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2 text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em]">
                  <Book className="w-3.5 h-3.5 text-amber-400" />
                  <span>Currently Reading</span>
                </div>
                <span className="text-[10px] font-mono-code text-white/30">01</span>
              </div>
              <h3 className="text-2xl font-light text-white font-serif-display">
                {profile.currentlyReading.title}
              </h3>
              <p className="text-xs font-mono-code text-white/50 mt-1">
                by {profile.currentlyReading.author}
              </p>
              <p className="mt-4 text-xs text-white/70 leading-relaxed font-light font-sans-body bg-[#141414] p-4 rounded-lg border border-white/5">
                "{profile.currentlyReading.note}"
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 text-[10px] font-mono-code text-white/35 uppercase tracking-wider">
              Tech Craft & Mindset
            </div>
          </div>

          {/* Card 2: Active Coding Stacks */}
          <div className="p-6 rounded-xl bg-[#0F0F0F] border border-white/5 hover:border-white/20 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2 text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em]">
                  <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Active Coding Focus</span>
                </div>
                <span className="text-[10px] font-mono-code text-white/30">02</span>
              </div>
              <ul className="space-y-3 mt-2">
                {profile.nowFocus.coding.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-xs text-white/80 font-light">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 text-[10px] font-mono-code text-white/35 uppercase tracking-wider">
              Semester 1 Tooling
            </div>
          </div>

          {/* Card 3: Campus Life at St. Thomas Kannur */}
          <div className="p-6 rounded-xl bg-[#0F0F0F] border border-white/5 hover:border-white/20 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2 text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em]">
                  <School className="w-3.5 h-3.5 text-blue-400" />
                  <span>Campus Life @ STM Kannur</span>
                </div>
                <span className="text-[10px] font-mono-code text-white/30">03</span>
              </div>
              <p className="text-xs text-white/70 leading-relaxed font-light font-sans-body bg-[#141414] p-4 rounded-lg border border-white/5">
                {profile.nowFocus.campusLife}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 text-[10px] font-mono-code text-white/35 uppercase tracking-wider">
              St. Thomas College of Engineering, Kannur
            </div>
          </div>

          {/* Card 4: Weekly Commitment */}
          <div className="p-6 rounded-xl bg-[#0F0F0F] border border-white/5 hover:border-white/20 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2 text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em]">
                  <Target className="w-3.5 h-3.5 text-rose-400" />
                  <span>Weekly Commitment</span>
                </div>
                <span className="text-[10px] font-mono-code text-white/30">04</span>
              </div>
              <p className="text-xs text-white/70 leading-relaxed font-light font-sans-body bg-[#141414] p-4 rounded-lg border border-white/5">
                {profile.nowFocus.weeklyGoal}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 text-[10px] font-mono-code text-white/35 flex items-center justify-between uppercase tracking-wider">
              <span>Consistency over cramming</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.6)] animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
