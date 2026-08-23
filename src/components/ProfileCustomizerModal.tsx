import React, { useState } from 'react';
import { UserProfile } from '../types';
import { X, Save, RotateCcw, Download, Sparkles, Check, Sliders } from 'lucide-react';
import { initialProfile } from '../data';

interface ProfileCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (newProfile: UserProfile) => void;
  onResetProfile: () => void;
}

export const ProfileCustomizerModal: React.FC<ProfileCustomizerModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  onResetProfile
}) => {
  const [formData, setFormData] = useState<UserProfile>({ ...profile });
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 1200);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(formData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `portfolio-config-${formData.nickname || 'profile'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#0F0F0F] border border-white/10 shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-full bg-[#141414] border border-white/10 flex items-center justify-center text-white/70">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-2xl font-light text-white font-serif-display">
              Personalize Identity & Parameters
            </h3>
            <p className="text-xs text-white/50 font-sans-body font-light">
              Edit your name, college details, bio, and socials. All changes are saved in your browser.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {/* Basic Identity */}
          <div className="space-y-3">
            <div className="text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em]">
              01. Identity & College Spec
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Full Name / Display Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Tagline / Role
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  College / Institution
                </label>
                <input
                  type="text"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Degree & Branch
                </label>
                <input
                  type="text"
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Batch & Years
                </label>
                <input
                  type="text"
                  value={formData.batch}
                  onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Status Indicator Badge
                </label>
                <input
                  type="text"
                  value={formData.statusTag}
                  onChange={(e) => setFormData({ ...formData, statusTag: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                Bio / Philosophy Statement
              </label>
              <textarea
                rows={3}
                value={formData.bioShort}
                onChange={(e) => setFormData({ ...formData, bioShort: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40 font-sans-body font-light"
              />
            </div>
          </div>

          {/* Socials & Contact */}
          <div className="space-y-3 pt-4 border-t border-white/5">
            <div className="text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em]">
              02. Contact & Transmission Links
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  GitHub Profile URL
                </label>
                <input
                  type="url"
                  value={formData.github}
                  onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  value={formData.linkedin}
                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  X / Twitter Profile URL
                </label>
                <input
                  type="url"
                  value={formData.twitter}
                  onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>
            </div>
          </div>

          {/* Currently Reading & Now Focus */}
          <div className="space-y-3 pt-4 border-t border-white/5">
            <div className="text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em]">
              03. Reading & /now State
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Book Title Currently Reading
                </label>
                <input
                  type="text"
                  value={formData.currentlyReading.title}
                  onChange={(e) => setFormData({
                    ...formData,
                    currentlyReading: { ...formData.currentlyReading, title: e.target.value }
                  })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Book Author
                </label>
                <input
                  type="text"
                  value={formData.currentlyReading.author}
                  onChange={(e) => setFormData({
                    ...formData,
                    currentlyReading: { ...formData.currentlyReading, author: e.target.value }
                  })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                Weekly Goal / Learning Sprint
              </label>
              <input
                type="text"
                value={formData.nowFocus.weeklyGoal}
                onChange={(e) => setFormData({
                  ...formData,
                  nowFocus: { ...formData.nowFocus, weeklyGoal: e.target.value }
                })}
                className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProfile();
                  setFormData({ ...initialProfile });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono-code uppercase tracking-wider text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 transition cursor-pointer"
                title="Reset all fields to default"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>

              <button
                type="button"
                onClick={handleExportJSON}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono-code uppercase tracking-wider text-white/70 hover:text-white hover:bg-white/10 border border-white/10 transition cursor-pointer"
                title="Export config to JSON file"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export JSON</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-xs font-mono-code uppercase tracking-wider text-white/60 hover:text-white transition cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-white/90 transition cursor-pointer shadow-sm"
              >
                {savedNotice ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Saved!</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Apply Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
