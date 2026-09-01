import React, { useState } from 'react';
import { TechDomain, ExplorationStatus } from '../types';
import { Compass, Flame, ArrowUpRight, Plus, CheckCircle2, Bookmark, X, BookOpen, Layers, Sparkles } from 'lucide-react';
import { isAdmin } from '../utils/admin';

interface ExplorationRadarProps {
  domains: TechDomain[];
  onAddDomain?: (domain: TechDomain) => void;
  onUpdateDomain?: (domain: TechDomain) => void;
}

export const ExplorationRadar: React.FC<ExplorationRadarProps> = ({
  domains,
  onAddDomain,
  onUpdateDomain
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeModalDomain, setActiveModalDomain] = useState<TechDomain | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New domain draft form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Core Tech');
  const [newStatus, setNewStatus] = useState<ExplorationStatus>('Active Tinkering');
  const [newExcitement, setNewExcitement] = useState(5);
  const [newSummary, setNewSummary] = useState('');
  const [newWhy, setNewWhy] = useState('');
  const [newMilestone, setNewMilestone] = useState('');
  const [newTools, setNewTools] = useState('');

  const statusColors: Record<ExplorationStatus, { bg: string; text: string; dot: string; border: string }> = {
    'Active Tinkering': {
      bg: 'bg-emerald-950/40',
      text: 'text-emerald-300',
      dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]',
      border: 'border-emerald-800/40'
    },
    'Deeply Curious': {
      bg: 'bg-violet-950/40',
      text: 'text-violet-300',
      dot: 'bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.6)]',
      border: 'border-violet-800/40'
    },
    'Foundational': {
      bg: 'bg-blue-950/40',
      text: 'text-blue-300',
      dot: 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.6)]',
      border: 'border-blue-800/40'
    },
    'Dipping Toes': {
      bg: 'bg-amber-950/40',
      text: 'text-amber-300',
      dot: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]',
      border: 'border-amber-800/40'
    },
    'On Radar': {
      bg: 'bg-white/5',
      text: 'text-white/60',
      dot: 'bg-white/40',
      border: 'border-white/10'
    }
  };

  const filterOptions = ['All', 'Active Tinkering', 'Deeply Curious', 'Foundational', 'Dipping Toes', 'On Radar'];

  const filteredDomains = selectedFilter === 'All'
    ? domains
    : domains.filter(d => d.status === selectedFilter);

  const handleCreateDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newDomain: TechDomain = {
      id: newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: newTitle.trim(),
      category: newCategory.trim() || 'Software Discipline',
      status: newStatus,
      excitementLevel: Number(newExcitement),
      summary: newSummary.trim() || 'Currently exploring this area of computer science.',
      whyInterested: newWhy.trim() || 'Curiosity driven exploration during B.Tech studies.',
      currentMilestone: newMilestone.trim() || 'Building foundational toy projects.',
      toolsAndTopics: newTools.split(',').map(t => t.trim()).filter(Boolean),
      resources: ['Curated documentation', 'College lab experiments']
    };

    if (onAddDomain) {
      onAddDomain(newDomain);
    }
    setIsAddModalOpen(false);
    // Reset
    setNewTitle('');
    setNewSummary('');
    setNewWhy('');
    setNewMilestone('');
    setNewTools('');
  };

  const showAdmin = isAdmin();

  return (
    <section id="radar" className="py-16 sm:py-24 border-b border-white/5 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-code text-white/40 uppercase tracking-[0.25em] mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Sequence 02 · Launchpad Strategy (2025–2029)</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white font-serif-display">
              Tech Exploration Radar
            </h2>
            <p className="mt-2 text-sm text-white/60 max-w-xl font-light font-sans-body">
              Testing multiple computational disciplines early to forge a deliberate core craft over 4 years.
            </p>
          </div>

          {showAdmin && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium bg-[#141414] hover:bg-white hover:text-black text-white/80 transition border border-white/10 hover:border-white cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Field</span>
              </button>
            </div>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3.5 py-1.5 text-xs rounded-full uppercase tracking-wider whitespace-nowrap transition cursor-pointer ${
                selectedFilter === filter
                  ? 'bg-white text-black font-semibold shadow-xs'
                  : 'bg-[#141414] text-white/50 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Radar Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDomains.map((domain, index) => {
            const badge = statusColors[domain.status] || statusColors['On Radar'];
            return (
              <div
                key={domain.id}
                onClick={() => setActiveModalDomain(domain)}
                className="group relative p-6 rounded-xl bg-[#0F0F0F] border border-white/5 hover:border-white/20 transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Top Status, Number & Excitement */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono-code text-white/30">
                      0{index + 1}
                    </span>

                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-mono-code border ${badge.bg} ${badge.text} ${badge.border}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                      {domain.status}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <div className="mb-3">
                    <div className="text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em] mb-1">
                      {domain.category}
                    </div>
                    <h3 className="text-xl font-light text-white group-hover:text-white font-serif-display flex items-center justify-between">
                      <span>{domain.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </h3>
                  </div>

                  {/* Summary */}
                  <p className="text-xs text-white/60 line-clamp-2 leading-relaxed mb-6 font-light font-sans-body">
                    {domain.summary}
                  </p>
                </div>

                {/* Tech Pills & Excitement score */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {domain.toolsAndTopics.slice(0, 3).map((tool, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-[10px] font-mono-code bg-white/5 border border-white/10 text-white/60"
                      >
                        {tool}
                      </span>
                    ))}
                    {domain.toolsAndTopics.length > 3 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono-code text-white/40">
                        +{domain.toolsAndTopics.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-0.5 text-xs font-mono-code text-amber-400" title={`Excitement: ${domain.excitementLevel}/5`}>
                    {Array.from({ length: domain.excitementLevel }).map((_, i) => (
                      <Flame key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Domain Detail Modal */}
        {activeModalDomain && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div
              className="w-full max-w-xl rounded-xl bg-[#0F0F0F] border border-white/15 shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveModalDomain(null)}
                className="absolute top-6 right-6 p-1.5 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-8">
                <div className="text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em] mb-1">
                  {activeModalDomain.category}
                </div>
                <h3 className="text-2xl font-light text-white font-serif-display">
                  {activeModalDomain.name}
                </h3>
              </div>

              {/* Status pill & excitement */}
              <div className="flex items-center gap-3 my-5 pb-4 border-b border-white/5">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs uppercase tracking-wider font-mono-code border ${statusColors[activeModalDomain.status]?.bg} ${statusColors[activeModalDomain.status]?.text} ${statusColors[activeModalDomain.status]?.border}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${statusColors[activeModalDomain.status]?.dot}`} />
                  {activeModalDomain.status}
                </span>

                <div className="flex items-center gap-2 text-xs font-mono-code text-white/50">
                  <span>Excitement:</span>
                  <div className="flex items-center">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Flame
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < activeModalDomain.excitementLevel
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Overview */}
              <div className="space-y-5 text-sm text-white/80 font-sans-body">
                <div>
                  <h4 className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-white/40 mb-2">
                    Scope of Exploration
                  </h4>
                  <p className="leading-relaxed bg-[#141414] p-4 rounded-lg border border-white/5 text-white/70 text-xs sm:text-sm font-light">
                    {activeModalDomain.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-white/40 mb-1">
                    Motivation at STM Kannur
                  </h4>
                  <p className="leading-relaxed text-white/60 text-xs sm:text-sm font-light">
                    {activeModalDomain.whyInterested}
                  </p>
                </div>

                <div>
                  <h4 className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-white/40 mb-1">
                    Current Milestone
                  </h4>
                  <div className="flex items-start gap-2.5 bg-emerald-950/30 text-emerald-300 p-3.5 rounded-lg border border-emerald-800/30 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{activeModalDomain.currentMilestone}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-white/40 mb-2">
                    Topics & Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeModalDomain.toolsAndTopics.map((tool, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded text-xs font-mono-code bg-[#141414] text-white/80 border border-white/10"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {activeModalDomain.resources && activeModalDomain.resources.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-white/40 mb-1">
                      References & Lab Materials
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-xs text-white/50">
                      {activeModalDomain.resources.map((res, i) => (
                        <li key={i}>{res}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex justify-end">
                <button
                  onClick={() => setActiveModalDomain(null)}
                  className="px-5 py-2 rounded-full bg-white text-black text-xs uppercase tracking-wider font-semibold cursor-pointer"
                >
                  Close Field
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add New Field Modal */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <form
              onSubmit={handleCreateDomain}
              className="w-full max-w-lg rounded-xl bg-[#0F0F0F] border border-white/15 shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm uppercase tracking-wider font-medium text-white">
                    Add Tech Discipline to Radar
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1 rounded-full text-white/40 hover:text-white hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Field / Discipline Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Game Engine Development, Rust & WebAssembly..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Systems, AI, Graphics"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                    Exploration Status
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as ExplorationStatus)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none"
                  >
                    <option value="Active Tinkering">Active Tinkering</option>
                    <option value="Deeply Curious">Deeply Curious</option>
                    <option value="Foundational">Foundational</option>
                    <option value="Dipping Toes">Dipping Toes</option>
                    <option value="On Radar">On Radar</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Excitement Level (1 to 5)
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={newExcitement}
                  onChange={(e) => setNewExcitement(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
                <div className="text-[10px] font-mono-code text-white/40 flex justify-between">
                  <span>Mild interest</span>
                  <span>Obsessed (5/5)</span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Summary
                </label>
                <textarea
                  rows={2}
                  placeholder="Brief 1-2 sentence description of this field..."
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Why I Want to Explore This
                </label>
                <textarea
                  rows={2}
                  placeholder="What makes this field fascinating for your 4-year journey?"
                  value={newWhy}
                  onChange={(e) => setNewWhy(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Key Tools / Topics (comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. C++, OpenGL, Shaders, Math"
                  value={newTools}
                  onChange={(e) => setNewTools(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-full text-xs uppercase tracking-wider text-white/50 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-white/90 cursor-pointer"
                >
                  Save Field
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
