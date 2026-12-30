import { isAdmin } from '../utils/admin';
import React, { useState, useEffect } from 'react';
import { Search, Compass, FolderGit2, BookOpen, Clock, Mail, Sliders, Moon, Sun, Copy, Check, ArrowRight, X } from 'lucide-react';
import { TechDomain, Project, Note } from '../types';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onToggleTheme: () => void;
  onOpenCustomizer: () => void;
  email: string;
  domains: TechDomain[];
  projects: Project[];
  notes: Note[];
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onToggleTheme,
  onOpenCustomizer,
  email,
  domains,
  projects,
  notes
}) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled by parent or shortcut
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickNavs = [
    { id: 'about', label: 'About & Launchpad Statement', icon: Compass, section: 'about' },
    { id: 'radar', label: 'Tech Exploration Radar', icon: Compass, section: 'radar' },
    { id: 'projects', label: 'Projects & Code Builds', icon: FolderGit2, section: 'projects' },
    { id: 'garden', label: 'Digital Garden & Notes', icon: BookOpen, section: 'garden' },
    { id: 'now', label: 'What I’m Doing /now', icon: Clock, section: 'now' },
    { id: 'connect', label: 'Connect & Contact', icon: Mail, section: 'connect' }
  ];

  const filteredNavs = quickNavs.filter(n => n.label.toLowerCase().includes(query.toLowerCase()));
  const filteredDomains = domains.filter(d => d.name.toLowerCase().includes(query.toLowerCase()) || d.category.toLowerCase().includes(query.toLowerCase()));
  const filteredProjects = projects.filter(p => p.title.toLowerCase().includes(query.toLowerCase()) || p.tagline.toLowerCase().includes(query.toLowerCase()));
  const filteredNotes = notes.filter(n => n.title.toLowerCase().includes(query.toLowerCase()));

  const handleSelectNav = (sectionId: string) => {
    onNavigate(sectionId);
    onClose();
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div
        className="w-full max-w-xl rounded-2xl bg-panel border border-white/10 shadow-2xl overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center px-4 border-b border-white/5 bg-card">
          <Search className="w-4 h-4 text-white/40 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Type a command or search anything..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full px-3 py-4 text-sm bg-transparent text-white placeholder-white/40 focus:outline-none font-sans-body font-light"
          />
          <button
            onClick={onClose}
            className="p-1.5 text-white/40 hover:text-white rounded-md transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {/* Quick Actions */}
          <div>
            <div className="px-2 py-1 text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em]">
              Navigation
            </div>
            <div className="space-y-0.5 mt-1">
              {filteredNavs.map((nav) => (
                <button
                  key={nav.id}
                  onClick={() => handleSelectNav(nav.section)}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-xs rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition cursor-pointer text-left font-sans-body"
                >
                  <div className="flex items-center gap-2.5">
                    <nav.icon className="w-3.5 h-3.5 text-white/40" />
                    <span>{nav.label}</span>
                  </div>
                  <ArrowRight className="w-3 h-3 text-white/30" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Tools */}
          <div>
            <div className="px-2 py-1 text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em]">
              Actions & Settings
            </div>
            <div className="space-y-0.5 mt-1">
              <button
                onClick={() => {
                  onToggleTheme();
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 text-xs rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition cursor-pointer text-left font-sans-body"
              >
                <div className="flex items-center gap-2.5">
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Toggle Dark / Light Theme</span>
                </div>
              </button>

{isAdmin() && (
              <button
                onClick={() => {
                  onOpenCustomizer();
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 text-xs rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition cursor-pointer text-left font-sans-body"
              >
                <div className="flex items-center gap-2.5">
                  <Sliders className="w-3.5 h-3.5 text-white/40" />
                  <span>Open Profile & Bio Customizer</span>
                </div>
              </button>
)}

              <button
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between px-3 py-2.5 text-xs rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition cursor-pointer text-left font-sans-body"
              >
                <div className="flex items-center gap-2.5">
                  <Copy className="w-3.5 h-3.5 text-white/40" />
                  <span>Copy Transmission Handle ({email})</span>
                </div>
                {copied && <Check className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
            </div>
          </div>

          {/* Found Domains */}
          {query.trim() && filteredDomains.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em]">
                Tech Radar Fields
              </div>
              <div className="space-y-0.5 mt-1">
                {filteredDomains.map((dom) => (
                  <button
                    key={dom.id}
                    onClick={() => handleSelectNav('radar')}
                    className="w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition cursor-pointer text-left"
                  >
                    <div>
                      <div className="font-medium text-white font-serif-display text-sm">{dom.name}</div>
                      <div className="text-[10px] font-mono-code text-white/40">{dom.status} · {dom.category}</div>
                    </div>
                    <ArrowRight className="w-3 h-3 text-white/30" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Found Notes */}
          {query.trim() && filteredNotes.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em]">
                Garden Notes
              </div>
              <div className="space-y-0.5 mt-1">
                {filteredNotes.map((nt) => (
                  <button
                    key={nt.id}
                    onClick={() => handleSelectNav('garden')}
                    className="w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition cursor-pointer text-left"
                  >
                    <div>
                      <div className="font-medium text-white font-serif-display text-sm">{nt.title}</div>
                      <div className="text-[10px] font-mono-code text-white/40">{nt.status} · {nt.readTime}</div>
                    </div>
                    <ArrowRight className="w-3 h-3 text-white/30" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Hint */}
        <div className="px-4 py-2.5 bg-card border-t border-white/5 text-[10px] font-mono-code text-white/40 flex items-center justify-between">
          <span>Navigate with click or arrow keys</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
