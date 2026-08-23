import React, { useState, useEffect } from 'react';
import { initialProfile, initialDomains, initialProjects, initialNotes } from './data';
import { UserProfile, TechDomain, Project, Note } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExplorationRadar } from './components/ExplorationRadar';
import { ProjectShowcase } from './components/ProjectShowcase';
import { DigitalGarden } from './components/DigitalGarden';
import { NowSection } from './components/NowSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProfileCustomizerModal } from './components/ProfileCustomizerModal';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { ScrollProgress } from './components/ScrollProgress';
import { InitialLoader } from './components/InitialLoader';

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('stm_portfolio_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // User Profile state
  const [profile, setProfile] = useState<UserProfile>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('stm_portfolio_profile');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse saved profile:', e);
        }
      }
    }
    return initialProfile;
  });

  // Domains / Tech Radar state
  const [domains, setDomains] = useState<TechDomain[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('stm_portfolio_domains');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse saved domains:', e);
        }
      }
    }
    return initialDomains;
  });

  // Projects state
  const [projects, setProjects] = useState<Project[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('stm_portfolio_projects');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse saved projects:', e);
        }
      }
    }
    return initialProjects;
  });

  // Notes / Digital Garden state
  const [notes, setNotes] = useState<Note[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('stm_portfolio_notes');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse saved notes:', e);
        }
      }
    }
    return initialNotes;
  });

  // Active section tracking for navbar
  const [activeSection, setActiveSection] = useState<string>('about');

  // Modals state
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Sync Dark mode with DOM
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('stm_portfolio_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('stm_portfolio_theme', 'light');
    }
  }, [darkMode]);

  // Persist Profile changes
  const handleSaveProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
    localStorage.setItem('stm_portfolio_profile', JSON.stringify(newProfile));
  };

  const handleResetProfile = () => {
    setProfile(initialProfile);
    setDomains(initialDomains);
    setProjects(initialProjects);
    setNotes(initialNotes);
    localStorage.removeItem('stm_portfolio_profile');
    localStorage.removeItem('stm_portfolio_domains');
    localStorage.removeItem('stm_portfolio_projects');
    localStorage.removeItem('stm_portfolio_notes');
  };

  // Add Domain handler
  const handleAddDomain = (newDomain: TechDomain) => {
    const updated = [newDomain, ...domains];
    setDomains(updated);
    localStorage.setItem('stm_portfolio_domains', JSON.stringify(updated));
  };

  // Add Project handler
  const handleAddProject = (newProj: Project) => {
    const updated = [newProj, ...projects];
    setProjects(updated);
    localStorage.setItem('stm_portfolio_projects', JSON.stringify(updated));
  };

  // Add Note handler
  const handleAddNote = (newNote: Note) => {
    const updated = [newNote, ...notes];
    setNotes(updated);
    localStorage.setItem('stm_portfolio_notes', JSON.stringify(updated));
  };

  // Scroll spy to update active section
  useEffect(() => {
    const sectionIds = ['about', 'radar', 'projects', 'garden', 'now', 'connect'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global key shortcut for Command Palette (⌘K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#E0E0E0] dark:bg-[#0D0D0D] dark:text-[#E0E0E0] selection:bg-white selection:text-black transition-colors duration-200 font-sans-body">
      {/* Initial Minimalist Boot Loader */}
      <InitialLoader name={profile.name} />

      {/* Top Scroll Depth Progress */}
      <ScrollProgress />

      {/* Top Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        activeSection={activeSection}
        name={profile.name}
      />

      <main className="relative">
        {/* Hero & Identity */}
        <Hero
          profile={profile}
          onOpenCustomizer={() => setIsCustomizerOpen(true)}
        />

        {/* Tech Exploration Radar (The Launchpad) */}
        <ExplorationRadar
          domains={domains}
          onAddDomain={handleAddDomain}
        />

        {/* Proof of Work & Builds */}
        <ProjectShowcase
          projects={projects}
          onAddProject={handleAddProject}
        />

        {/* Digital Garden & Learning Logs */}
        <DigitalGarden
          notes={notes}
          onAddNote={handleAddNote}
        />

        {/* The /now Page Section */}
        <NowSection
          profile={profile}
          onOpenCustomizer={() => setIsCustomizerOpen(true)}
        />

        {/* Contact & Connect */}
        <ContactSection
          profile={profile}
        />
      </main>

      {/* Footer */}
      <Footer
        profile={profile}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* Profile & Bio Customizer Modal */}
      <ProfileCustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        profile={profile}
        onSaveProfile={handleSaveProfile}
        onResetProfile={handleResetProfile}
      />

      {/* Search & Quick Command Palette */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={handleNavigate}
        onToggleTheme={() => setDarkMode(prev => !prev)}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
        email={profile.email}
        domains={domains}
        projects={projects}
        notes={notes}
      />
    </div>
  );
}
