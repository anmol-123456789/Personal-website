import { isAdmin } from '../utils/admin';
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Compass, Github, Linkedin, Twitter, Mail, ArrowUpRight, Sparkles, MapPin, GraduationCap, ChevronDown, ChevronUp, Terminal, Layers } from 'lucide-react';

interface HeroProps {
  profile: UserProfile;
  onOpenCustomizer: () => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, onOpenCustomizer }) => {
  const [showManifesto, setShowManifesto] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="about" className="border-b border-white/5 bg-page">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Primary Editorial Section (8 cols) */}
        <div className="lg:col-span-8 p-6 sm:p-12 lg:p-16 lg:border-r border-white/5 flex flex-col justify-between">
          <div>
            {/* Badges / Sequence line */}
            <div className="flex flex-wrap items-center gap-2.5 mb-8">
              <span className="inline-block px-3 py-1 border border-white/20 rounded-full text-[10px] font-mono-code uppercase tracking-wider text-white/80">
                {profile.degree}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-white/10 rounded-full text-[10px] uppercase tracking-wider text-white/50">
                <GraduationCap className="w-3 h-3 text-white/40" />
                <span>{profile.college}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-white/10 rounded-full text-[10px] uppercase tracking-wider text-white/50">
                <MapPin className="w-3 h-3 text-white/40" />
                <span>{profile.location}</span>
              </span>
            </div>

            {/* Giant Editorial Heading */}
            <h1 className="text-6xl sm:text-7xl lg:text-[92px] leading-[0.88] font-light tracking-tighter text-white mb-8 font-serif-display">
              {profile.name} <br />
              <span className="italic text-white/35 font-normal">St. Thomas Kannur</span>
            </h1>

            {/* Subtext */}
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/60 font-light font-sans-body mb-4">
              {profile.bioShort}
            </p>

            <p className="max-w-lg text-xs sm:text-sm leading-relaxed text-white/40 font-mono-code">
              {profile.batch} · Navigating early foundational computing, systems, and open-source architecture.
            </p>
          </div>

          {/* Action Row & Dividers */}
          <div className="mt-12 pt-8 border-t border-white/5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollTo('radar')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black hover:bg-white/90 text-xs uppercase tracking-wider font-semibold transition cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Exploration Radar</span>
              </button>

              <button
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-card hover:bg-white/10 text-white/80 hover:text-white text-xs uppercase tracking-wider transition border border-white/10 cursor-pointer"
              >
                <span>View Builds</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/40" />
              </button>

              <button
                onClick={() => setShowManifesto(!showManifesto)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs uppercase tracking-wider text-white/50 hover:text-white hover:bg-white/5 transition cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-white/40" />
                <span>Manifesto</span>
                {showManifesto ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Subtle Scroll Cue */}
            <div className="mt-8 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-white/20"></div>
              <span className="text-[10px] font-mono-code uppercase tracking-[0.35em] text-white/30">
                Scroll through the sequence
              </span>
            </div>
          </div>
        </div>

        {/* Right Secondary Panel (4 cols) with Artistic Flair Side Details */}
        <div className="lg:col-span-4 p-6 sm:p-10 lg:p-12 bg-panel flex flex-col justify-between border-t lg:border-t-0 border-white/5">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[11px] uppercase tracking-[0.25em] text-white/40 font-medium">
                Active Trajectory
              </h3>
              <span className="text-[10px] font-mono-code text-white/25">SEM 01</span>
            </div>

            {/* Numbered Interest Sequence */}
            <ul className="space-y-6">
              <li
                onClick={() => scrollTo('radar')}
                className="group cursor-pointer border-b border-white/5 pb-4 transition"
              >
                <div className="text-[10px] font-mono-code mb-1 text-white/30">01</div>
                <div className="text-base sm:text-lg font-light text-white/80 group-hover:text-white group-hover:translate-x-2 transition-transform">
                  Low-level Architecture & C
                </div>
                <div className="text-[11px] text-white/40 mt-0.5">Memory models, UNIX tooling & algorithms</div>
              </li>

              <li
                onClick={() => scrollTo('radar')}
                className="group cursor-pointer border-b border-white/5 pb-4 transition"
              >
                <div className="text-[10px] font-mono-code mb-1 text-white/30">02</div>
                <div className="text-base sm:text-lg font-light text-white/80 group-hover:text-white group-hover:translate-x-2 transition-transform">
                  Modern Web Craft & Full-Stack
                </div>
                <div className="text-[11px] text-white/40 mt-0.5">TypeScript, React, distributed services</div>
              </li>

              <li
                onClick={() => scrollTo('radar')}
                className="group cursor-pointer border-b border-white/5 pb-4 transition"
              >
                <div className="text-[10px] font-mono-code mb-1 text-white/30">03</div>
                <div className="text-base sm:text-lg font-light text-white/80 group-hover:text-white group-hover:translate-x-2 transition-transform">
                  AI Agents & Creative Computing
                </div>
                <div className="text-[11px] text-white/40 mt-0.5">LLM interfaces, human-computer interaction</div>
              </li>
            </ul>
          </div>

          {/* Telemetry & Social Strip */}
          <div className="pt-8 border-t border-white/5 mt-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.7)]"></div>
              <span className="text-[10px] uppercase tracking-widest text-white/60">
                {profile.statusTag}
              </span>
            </div>

            <div className="font-mono text-[11px] text-white/35 leading-relaxed space-y-0.5 mb-6">
              <div>&gt; LOC: KANNUR_KL</div>
              <div>&gt; INST: ST_THOMAS_ENGG</div>
              <div>&gt; BATCH: {profile.batch}</div>
              <div>&gt; FOCUS: EXPLORATION_PHASE</div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2">
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition"
                  title="GitHub"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition"
                  title="LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
              )}
              {profile.twitter && (
                <a
                  href={profile.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition"
                  title="X / Twitter"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
              )}
              <a
                href={`mailto:${profile.email}`}
                className="w-8 h-8 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition"
                title="Email"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Collapsible Manifesto Section */}
      {showManifesto && (
        <div className="max-w-7xl mx-auto p-6 sm:p-10 border-t border-white/5 bg-panel/60">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
              <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-white/90">
                The 4-Year B.Tech Launchpad Manifesto
              </h3>
            </div>
{isAdmin() && (
            <button
              onClick={onOpenCustomizer}
              className="text-[11px] font-mono-code text-white/40 hover:text-white underline cursor-pointer"
            >
              Customize
            </button>
)}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {profile.manifesto.map((rule, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-card border border-white/5">
                <span className="font-mono-code text-white/30 text-[10px] block mb-2">0{idx + 1}.</span>
                <p className="text-xs text-white/70 leading-relaxed font-sans-body">{rule}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

