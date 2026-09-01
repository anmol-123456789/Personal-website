import React, { useState } from 'react';
import { Project, ProjectStage } from '../types';
import { FolderGit2, Github, ExternalLink, Plus, X, Sparkles, Check, Tag } from 'lucide-react';
import { isAdmin } from '../utils/admin';

interface ProjectShowcaseProps {
  projects: Project[];
  onAddProject?: (project: Project) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  projects,
  onAddProject
}) => {
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // New project form state
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [stage, setStage] = useState<ProjectStage>('Active Build');
  const [category, setCategory] = useState('Web & Systems');
  const [techStack, setTechStack] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [highlights, setHighlights] = useState('');

  const stageBadges: Record<ProjectStage, { bg: string; text: string; border: string }> = {
    'Shipped': {
      bg: 'bg-emerald-950/40',
      text: 'text-emerald-300',
      border: 'border-emerald-800/40'
    },
    'Active Build': {
      bg: 'bg-blue-950/40',
      text: 'text-blue-300',
      border: 'border-blue-800/40'
    },
    'Experiment': {
      bg: 'bg-purple-950/40',
      text: 'text-purple-300',
      border: 'border-purple-800/40'
    },
    'Concept': {
      bg: 'bg-white/5',
      text: 'text-white/60',
      border: 'border-white/10'
    }
  };

  const stagesList = ['All', 'Shipped', 'Active Build', 'Experiment', 'Concept'];

  const filteredProjects = selectedStage === 'All'
    ? projects
    : projects.filter(p => p.stage === selectedStage);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newProj: Project = {
      id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: title.trim(),
      tagline: tagline.trim() || 'A side project built during engineering exploration.',
      description: description.trim() || tagline.trim(),
      stage,
      category,
      techStack: techStack.split(',').map(s => s.trim()).filter(Boolean),
      githubUrl: githubUrl.trim() || undefined,
      liveUrl: liveUrl.trim() || undefined,
      highlights: highlights.split('\n').map(h => h.trim()).filter(Boolean),
      featured: true
    };

    if (onAddProject) {
      onAddProject(newProj);
    }
    setIsAddOpen(false);
    // Reset
    setTitle('');
    setTagline('');
    setDescription('');
    setTechStack('');
    setGithubUrl('');
    setLiveUrl('');
    setHighlights('');
  };

  const showAdmin = isAdmin();

  return (
    <section id="projects" className="py-16 sm:py-24 border-b border-white/5 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-code text-white/40 uppercase tracking-[0.25em] mb-2">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Sequence 03 · Applied Code & Experiments</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white font-serif-display">
              Projects & Prototypes
            </h2>
            <p className="mt-2 text-sm text-white/60 max-w-xl font-light font-sans-body">
              From low-level C memory experiments to modern web apps and campus utilities. Building early and learning fast.
            </p>
          </div>

          {showAdmin && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsAddOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium bg-[#141414] hover:bg-white hover:text-black text-white/80 transition border border-white/10 hover:border-white cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Project</span>
              </button>
            </div>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {stagesList.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStage(st)}
              className={`px-3.5 py-1.5 text-xs rounded-full uppercase tracking-wider whitespace-nowrap transition cursor-pointer ${
                selectedStage === st
                  ? 'bg-white text-black font-semibold shadow-xs'
                  : 'bg-[#141414] text-white/50 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project, index) => {
            const badge = stageBadges[project.stage] || stageBadges['Concept'];
            return (
              <div
                key={project.id}
                onClick={() => setActiveProjectModal(project)}
                className="group p-6 rounded-xl bg-[#0F0F0F] border border-white/5 hover:border-white/20 transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono-code text-white/30">
                      0{index + 1}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-mono-code border ${badge.bg} ${badge.text} ${badge.border}`}>
                        {project.stage}
                      </span>
                      <span className="text-[10px] font-mono-code text-white/40 uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-light text-white font-serif-display group-hover:text-white transition flex items-center justify-between mb-2">
                    <span>{project.title}</span>
                  </h3>

                  <p className="text-xs text-white/60 leading-relaxed line-clamp-2 mb-6 font-light font-sans-body">
                    {project.tagline}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-[10px] font-mono-code bg-white/5 border border-white/10 text-white/60"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono-code text-white/40">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded text-white/40 hover:text-white hover:bg-white/10 transition"
                        title="View Code on GitHub"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded text-white/40 hover:text-white hover:bg-white/10 transition"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Project Detail Modal */}
        {activeProjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div
              className="w-full max-w-xl rounded-xl bg-[#0F0F0F] border border-white/15 shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveProjectModal(null)}
                className="absolute top-6 right-6 p-1.5 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-mono-code border ${stageBadges[activeProjectModal.stage]?.bg} ${stageBadges[activeProjectModal.stage]?.text} ${stageBadges[activeProjectModal.stage]?.border}`}>
                    {activeProjectModal.stage}
                  </span>
                  <span className="text-[10px] font-mono-code text-white/40 uppercase tracking-wider">
                    {activeProjectModal.category}
                  </span>
                </div>
                <h3 className="text-2xl font-light text-white font-serif-display">
                  {activeProjectModal.title}
                </h3>
                <p className="text-xs text-white/50 mt-1 font-light font-sans-body">
                  {activeProjectModal.tagline}
                </p>
              </div>

              <div className="mt-6 space-y-5 text-sm text-white/80 font-sans-body">
                <div>
                  <h4 className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-white/40 mb-1">
                    Description & Motivation
                  </h4>
                  <p className="leading-relaxed text-xs sm:text-sm text-white/70 font-light bg-[#141414] p-4 rounded-lg border border-white/5">
                    {activeProjectModal.description}
                  </p>
                </div>

                {activeProjectModal.highlights && activeProjectModal.highlights.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-white/40 mb-2">
                      Key Highlights & Learnings
                    </h4>
                    <ul className="space-y-1.5">
                      {activeProjectModal.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-white/60 font-light">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-white/40 mb-2">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProjectModal.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded text-xs font-mono-code bg-[#141414] text-white/80 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {activeProjectModal.githubUrl && (
                    <a
                      href={activeProjectModal.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold bg-[#141414] text-white border border-white/10 hover:border-white transition"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>View GitHub</span>
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="px-5 py-2 rounded-full bg-white text-black text-xs uppercase tracking-wider font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add Project Modal */}
        {isAddOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <form
              onSubmit={handleCreate}
              className="w-full max-w-lg rounded-xl bg-[#0F0F0F] border border-white/15 shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm uppercase tracking-wider font-medium text-white">
                    Add Side Project or Experiment
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="p-1 rounded-full text-white/40 hover:text-white hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Project Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Memory Cache Simulator, STM Campus Map"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                    Stage
                  </label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value as ProjectStage)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none"
                  >
                    <option value="Active Build">Active Build</option>
                    <option value="Experiment">Experiment</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Concept">Concept</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Systems, Web, Tooling"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Tagline (One sentence)
                </label>
                <input
                  type="text"
                  placeholder="Short, punchy summary of what it does"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Detailed Description
                </label>
                <textarea
                  rows={2}
                  placeholder="What problem does it solve? What motivated you to build it?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Tech Stack (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. C, Makefile, Linux, React"
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  GitHub URL (optional)
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/your-username/repo"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 rounded-full text-xs uppercase tracking-wider text-white/50 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-white/90 cursor-pointer"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
