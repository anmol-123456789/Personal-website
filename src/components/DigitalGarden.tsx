import React, { useState } from 'react';
import { Note, NoteStatus } from '../types';
import { BookOpen, Search, Plus, X, ArrowUpRight, Calendar, Clock, Tag, Sparkles } from 'lucide-react';
import { isAdmin } from '../utils/admin';

interface DigitalGardenProps {
  notes: Note[];
  onAddNote?: (note: Note) => void;
}

export const DigitalGarden: React.FC<DigitalGardenProps> = ({
  notes,
  onAddNote
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [activeReadingNote, setActiveReadingNote] = useState<Note | null>(null);
  const [isNewNoteOpen, setIsNewNoteOpen] = useState(false);

  // New Note form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Learning Log');
  const [status, setStatus] = useState<NoteStatus>('Seedling');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');

  const statusIcons: Record<NoteStatus, { symbol: string; label: string; text: string; bg: string; border: string }> = {
    'Seedling': {
      symbol: '🌱',
      label: 'Seedling (Raw Draft)',
      text: 'text-amber-300',
      bg: 'bg-amber-950/40',
      border: 'border-amber-800/40'
    },
    'Budding': {
      symbol: '🌿',
      label: 'Budding (Refining)',
      text: 'text-emerald-300',
      bg: 'bg-emerald-950/40',
      border: 'border-emerald-800/40'
    },
    'Evergreen': {
      symbol: '🌲',
      label: 'Evergreen (Core Idea)',
      text: 'text-blue-300',
      bg: 'bg-blue-950/40',
      border: 'border-blue-800/40'
    }
  };

  // Collect all unique tags
  const allTags = ['All', ...Array.from(new Set(notes.flatMap(n => n.tags)))];

  const filteredNotes = notes.filter(note => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTag = selectedTag === 'All' || note.tags.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newNote: Note = {
      id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: title.trim(),
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      date: 'Aug 2025',
      readTime: `${Math.max(1, Math.ceil(content.split(' ').length / 150))} min read`,
      status,
      category,
      excerpt: excerpt.trim() || content.slice(0, 120) + '...',
      content: content.trim() || 'Work in progress note.',
      tags: tags.split(',').map(t => t.trim()).filter(Boolean)
    };

    if (onAddNote) {
      onAddNote(newNote);
    }
    setIsNewNoteOpen(false);
    // Reset
    setTitle('');
    setExcerpt('');
    setContent('');
    setTags('');
  };

  const showAdmin = isAdmin();

  return (
    <section id="garden" className="py-16 sm:py-24 border-b border-white/5 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-code text-white/40 uppercase tracking-[0.25em] mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Sequence 04 · Digital Garden & Reflections</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white font-serif-display">
              Field Notes & Essays
            </h2>
            <p className="mt-2 text-sm text-white/60 max-w-xl font-light font-sans-body">
              Unfiltered thoughts, technical realizations, and semester chronicles from St. Thomas Kannur. Notes grow from seedlings to evergreen essays.
            </p>
          </div>

          {showAdmin && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsNewNoteOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium bg-[#141414] hover:bg-white hover:text-black text-white/80 transition border border-white/10 hover:border-white cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Write Note</span>
              </button>
            </div>
          )}
        </div>

        {/* Search & Tag Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Search essays, technical notes, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs rounded-full bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40 font-sans-body"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 text-xs rounded-full uppercase tracking-wider whitespace-nowrap transition cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-white text-black font-semibold shadow-xs'
                    : 'bg-[#141414] text-white/50 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Notes List */}
        <div className="space-y-4">
          {filteredNotes.map((note, index) => {
            const st = statusIcons[note.status] || statusIcons['Seedling'];
            return (
              <div
                key={note.id}
                onClick={() => setActiveReadingNote(note)}
                className="group p-6 rounded-xl bg-[#0F0F0F] border border-white/5 hover:border-white/20 transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-3 text-[11px] font-mono-code text-white/40">
                    <span className="text-white/25">0{index + 1}</span>
                    <span>·</span>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider border ${st.bg} ${st.text} ${st.border}`}>
                      <span>{st.symbol}</span>
                      <span>{note.status}</span>
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-white/40" />
                      <span>{note.date}</span>
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-white/40" />
                      <span>{note.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-light text-white font-serif-display group-hover:text-white transition flex items-center gap-2">
                    <span>{note.title}</span>
                  </h3>

                  <p className="text-xs text-white/60 leading-relaxed font-light font-sans-body line-clamp-2">
                    {note.excerpt}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0">
                  <div className="flex flex-wrap gap-1.5">
                    {note.tags.slice(0, 2).map((t, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-[10px] font-mono-code bg-white/5 border border-white/10 text-white/50"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs uppercase tracking-wider font-semibold text-white/80 group-hover:text-white transition">
                    <span>Read Note</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note Reader Modal */}
        {activeReadingNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div
              className="w-full max-w-2xl rounded-xl bg-[#0F0F0F] border border-white/15 shadow-2xl p-6 sm:p-10 relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveReadingNote(null)}
                className="absolute top-6 right-6 p-1.5 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code text-white/40 mb-3 pr-10">
                <span className="px-2 py-0.5 rounded uppercase tracking-wider bg-white/5 text-white/70 border border-white/10">
                  {activeReadingNote.category}
                </span>
                <span>·</span>
                <span>{activeReadingNote.date}</span>
                <span>·</span>
                <span>{activeReadingNote.readTime}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white font-serif-display mb-4 leading-tight">
                {activeReadingNote.title}
              </h2>

              <div className="p-4 rounded-lg bg-[#141414] border border-white/5 text-xs text-white/60 italic mb-6 font-serif-display">
                "{activeReadingNote.excerpt}"
              </div>

              {/* Body Content */}
              <div className="prose prose-invert max-w-none text-sm text-white/80 leading-relaxed space-y-4 font-light font-sans-body whitespace-pre-line">
                {activeReadingNote.content}
              </div>

              {/* Tags */}
              <div className="mt-8 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {activeReadingNote.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded text-xs font-mono-code bg-[#141414] text-white/60 border border-white/10"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveReadingNote(null)}
                  className="px-5 py-2 rounded-full bg-white text-black text-xs uppercase tracking-wider font-semibold cursor-pointer"
                >
                  Close Note
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add Note Modal */}
        {isNewNoteOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <form
              onSubmit={handleCreateNote}
              className="w-full max-w-lg rounded-xl bg-[#0F0F0F] border border-white/15 shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm uppercase tracking-wider font-medium text-white">
                    Write to Digital Garden
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsNewNoteOpen(false)}
                  className="p-1 rounded-full text-white/40 hover:text-white hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Note Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. My first week learning Linux at STM..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                    Growth State
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as NoteStatus)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none"
                  >
                    <option value="Seedling">🌱 Seedling (Rough draft)</option>
                    <option value="Budding">🌿 Budding (Refining)</option>
                    <option value="Evergreen">🌲 Evergreen (Solidified)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. College, Systems, Web"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Excerpt (One-line summary)
                </label>
                <input
                  type="text"
                  placeholder="Key takeaway or teaser..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Note Content (Markdown / paragraphs supported)
                </label>
                <textarea
                  rows={6}
                  required
                  placeholder="Write your raw reflections, code snippets, or discoveries..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. C, Linux, Mindset, Kannur"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white focus:outline-none focus:border-white/40"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsNewNoteOpen(false)}
                  className="px-4 py-2 rounded-full text-xs uppercase tracking-wider text-white/50 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-white/90 cursor-pointer"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
