import React from 'react';
import { Sparkles, Moon, Sun, Sliders, Search, Compass, FolderGit2, BookOpen, Clock, Mail } from 'lucide-react';
import { isAdmin } from '../utils/admin';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  onOpenCustomizer: () => void;
  onOpenCommandPalette: () => void;
  activeSection: string;
  name: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenCustomizer,
  onOpenCommandPalette,
  activeSection,
  name
}) => {
  const navItems = [
    { id: 'about', label: 'About', icon: Sparkles },
    { id: 'radar', label: 'Tech Radar', icon: Compass },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'garden', label: 'Garden', icon: BookOpen },
    { id: 'now', label: 'Now', icon: Clock },
    { id: 'connect', label: 'Connect', icon: Mail }
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const showAdmin = isAdmin();

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#0D0D0D]/90 border-b border-white/5 transition-colors">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 h-18 flex items-center justify-between">
        {/* Brand / Logo */}
        <button
          onClick={() => scrollTo('about')}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          title="Back to top"
        >
          <span className="w-8 h-8 rounded-sm bg-white/10 border border-white/20 text-white font-mono-code font-light text-xs flex items-center justify-center transition-all group-hover:bg-white group-hover:text-black">
            {name.charAt(0).toUpperCase()}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-[0.25em] font-medium text-white/90 group-hover:text-white transition">
                {name}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.7)]" title="Active Explorer" />
            </div>
            <div className="text-[10px] font-mono-code tracking-widest text-white/40 uppercase">
              STM Kannur · CSE '29
            </div>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-xs uppercase tracking-widest transition-all cursor-pointer ${
                  isActive
                    ? 'text-white font-semibold underline underline-offset-8 decoration-white/50'
                    : 'text-white/60 hover:text-white hover:translate-y-[-1px]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions (Cmd+K, Edit Profile - Admin Only, Theme Toggle) */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenCommandPalette}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono-code text-white/50 bg-[#141414] border border-white/10 hover:border-white/25 hover:text-white transition cursor-pointer"
            title="Search & Quick Actions (⌘K)"
          >
            <Search className="w-3.5 h-3.5 text-white/40" />
            <span className="text-[11px] uppercase tracking-wider">Search</span>
            <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white/70 font-mono">
              ⌘K
            </kbd>
          </button>

          {showAdmin && (
            <button
              onClick={onOpenCustomizer}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs uppercase tracking-wider text-white/70 bg-[#141414] hover:bg-white hover:text-black transition cursor-pointer border border-white/10 hover:border-white"
              title="Customize your name, links, and bio"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[11px]">Edit Profile</span>
            </button>
          )}

          <button
            onClick={() => setDarkMode(prev => !prev)}
            className="w-8 h-8 flex items-center justify-center rounded-full text-white/60 hover:text-white hover:bg-white/10 border border-white/10 transition cursor-pointer"
            aria-label="Toggle theme"
            title={darkMode ? 'Switch Theme' : 'Switch Theme'}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-white/70" />}
          </button>
        </div>
      </div>

      {/* Mobile Sub-Navbar */}
      <div className="md:hidden flex items-center justify-between overflow-x-auto px-4 py-2 border-t border-white/5 scrollbar-none gap-2 bg-[#0D0D0D]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`whitespace-nowrap px-2.5 py-1 text-[11px] uppercase tracking-wider rounded transition ${
              activeSection === item.id
                ? 'text-white font-semibold bg-white/10'
                : 'text-white/50 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
};
