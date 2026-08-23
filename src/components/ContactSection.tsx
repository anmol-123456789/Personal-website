import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Mail, Github, Linkedin, Twitter, Copy, Check, Send, Coffee, MapPin, Sparkles } from 'lucide-react';

interface ContactSectionProps {
  profile: UserProfile;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Create a mailto link so it works seamlessly client-side without requiring a backend server
    const subject = encodeURIComponent(`Hello from ${senderName || 'a visitor'} via your website`);
    const body = encodeURIComponent(
      `Hi ${profile.name},\n\n${message}\n\nFrom: ${senderName} (${senderEmail || 'No email provided'})`
    );
    window.open(`mailto:${profile.email}?subject=${subject}&body=${body}`, '_blank');

    setSentSuccess(true);
    setTimeout(() => {
      setSentSuccess(false);
      setMessage('');
      setSenderName('');
      setSenderEmail('');
    }, 4000);
  };

  return (
    <section id="connect" className="py-16 sm:py-24 border-b border-white/5 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex items-center gap-2 text-[11px] font-mono-code text-white/40 uppercase tracking-[0.25em] mb-2">
          <Mail className="w-3.5 h-3.5" />
          <span>Sequence 06 · Dispatch & Transmission</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white font-serif-display mb-2">
          Get in Touch
        </h2>
        <p className="text-sm text-white/60 max-w-xl mb-10 font-light font-sans-body">
          Whether you’re a fellow student at St. Thomas Kannur, a senior with advice, or someone who loves building software—my inbox is always open.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Direct Info Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-xl bg-[#0F0F0F] border border-white/5 space-y-6">
              <div>
                <div className="text-[10px] font-mono-code text-white/40 uppercase tracking-[0.2em] mb-2">
                  Primary Transmission
                </div>
                <div className="flex items-center justify-between gap-2 p-3 rounded-lg bg-[#141414] border border-white/10">
                  <span className="text-xs font-mono-code text-white truncate">
                    {profile.email}
                  </span>
                  <button
                    onClick={copyEmail}
                    className="p-1.5 rounded text-white/50 hover:text-white hover:bg-white/10 transition cursor-pointer"
                    title="Copy Email Address"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-3 text-xs text-white/60 font-light font-sans-body">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-white/40" />
                  <span>St. Thomas College of Engineering, Kannur, Kerala</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Coffee className="w-3.5 h-3.5 text-amber-400" />
                  <span>Open to campus hackathons, open source & tech chats</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-white/5 flex items-center gap-2">
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-mono-code uppercase tracking-wider bg-[#141414] text-white/70 hover:text-white hover:bg-white/10 border border-white/10 transition"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-mono-code uppercase tracking-wider bg-[#141414] text-white/70 hover:text-white hover:bg-white/10 border border-white/10 transition"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {profile.twitter && (
                  <a
                    href={profile.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-mono-code uppercase tracking-wider bg-[#141414] text-white/70 hover:text-white hover:bg-white/10 border border-white/10 transition"
                  >
                    <Twitter className="w-3.5 h-3.5" />
                    <span>X</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Quick Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSendMessage}
              className="p-6 sm:p-8 rounded-xl bg-[#0F0F0F] border border-white/5 space-y-4"
            >
              <div className="flex items-center gap-2 pb-3 border-b border-white/5">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs uppercase tracking-wider font-mono-code text-white">
                  Drop a Quick Note or Advice
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul / Senior / Dev"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                    Your Email (optional)
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-white/60 mb-1">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Hey, loved your tech radar. Want to collaborate on a project or share some CSE tips?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#141414] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/40 font-sans-body font-light"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <div className="text-[10px] font-mono-code text-white/40">
                  {sentSuccess ? (
                    <span className="text-emerald-400 font-medium">
                      Opening your mail client!
                    </span>
                  ) : (
                    <span>Direct client-side mailto trigger</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-white/90 transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
