import React, { useState } from 'react';
import { 
  FileText, 
  Send, 
  Github, 
  Linkedin, 
  Mail, 
  Terminal, 
  Sparkles, 
  CheckCircle2, 
  Copy, 
  Check, 
  ExternalLink,
  Code2,
  Server,
  Cpu,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-white">
      {/* Background Subtle Mesh Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3f4f6_1px,transparent_1px),linear-gradient(to_bottom,#f3f4f6_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Biography & Value Prop */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold mb-6 shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Q3 Senior/Staff Roles & Advisory</span>
            </div>

            {/* Engineer Profile Card Row */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80" 
                  alt="Alex Rivers Portrait" 
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-md ring-2 ring-gray-100"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-gray-900 rounded-full flex items-center justify-center border-2 border-white text-white" title="Verified Staff Engineer">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 tracking-tight">{PERSONAL_INFO.name}</h2>
                <p className="text-xs font-mono text-gray-500 font-medium">{PERSONAL_INFO.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">San Francisco, CA • Ex-Vercel, Ex-Stripe</p>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-[1.15] mb-6">
              Building Scalable Digital Products That <span className="text-gray-900 underline decoration-indigo-300 decoration-wavy decoration-2">Solve Real Business Problems.</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-gray-600 font-normal leading-relaxed mb-8 max-w-2xl">
              Full Stack Software Engineer & Distributed Systems Architect specializing in high-performance backends (
              <span className="font-semibold text-gray-900">Python, Django, FastAPI</span>), reactive web apps (
              <span className="font-semibold text-gray-900">React, TypeScript, Next.js</span>), and resilient multi-cloud architecture (
              <span className="font-semibold text-gray-900">PostgreSQL, Docker, Kubernetes, GCP, AWS, AI</span>).
            </p>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto mb-8">
              <button
                onClick={onOpenResumeModal}
                className="flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gray-900 hover:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer group"
              >
                <FileText className="w-4 h-4 text-gray-300 group-hover:scale-110 transition-transform" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                className="flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-gray-800 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-xl transition-all"
              >
                <Send className="w-4 h-4 text-gray-600" />
                <span>Contact Me</span>
              </a>

              {/* Social Link Quick Icons */}
              <div className="flex items-center gap-1.5 ml-auto sm:ml-2 pl-2 border-l border-gray-200">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  title="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer relative"
                  title="Copy Email"
                >
                  {copiedEmail ? <Check className="w-5 h-5 text-emerald-600" /> : <Mail className="w-5 h-5" />}
                  {copiedEmail && (
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 text-[10px] font-mono text-white bg-gray-900 rounded shadow-xs">
                      Copied!
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Floating Tech Stack Badges */}
            <div className="w-full pt-4 border-t border-gray-100">
              <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 font-semibold mb-3">
                Core Engineering Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {PERSONAL_INFO.heroBadges.map((badge) => (
                  <span
                    key={badge.name}
                    className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono font-medium border ${badge.color} hover:scale-105 transition-transform cursor-default`}
                  >
                    {badge.name}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Hero Engineer Studio Portrait */}
          <div className="lg:col-span-5 relative">
            
            {/* Ambient Red & Indigo Glow backdrop */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-red-500/30 via-rose-400/20 to-indigo-500/20 rounded-3xl blur-xl opacity-80" />

            {/* Main Portrait Frame */}
            <div className="relative bg-red-950 rounded-2xl shadow-2xl border border-red-900/40 overflow-hidden group">
              
              {/* Studio Backdrop Header Pill */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white text-[11px] font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Alex Rivers • Executive Profile</span>
              </div>

              {/* Portrait Photo */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-red-900 to-red-950 flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80" 
                  alt="Alex Rivers Portrait" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Red Studio Gradient Overlay for warmth matching NuelConceptFilms aesthetic */}
                <div className="absolute inset-0 bg-gradient-to-t from-red-950/80 via-transparent to-red-900/20 pointer-events-none" />
              </div>

              {/* Bottom Caption Overlay Bar */}
              <div className="p-4 bg-gray-950/90 backdrop-blur-md border-t border-gray-800/80 flex items-center justify-between text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="font-semibold text-white">Lead Architect & Senior Staff Engineer</span>
                </div>
                <span className="font-mono text-[10px] text-gray-400">08170895202</span>
              </div>

            </div>

            {/* Floating Metric Badge 1 */}
            <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-white p-3.5 rounded-2xl shadow-xl border border-gray-200 items-center gap-3 animate-float">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-gray-900">10+ Years Experience</div>
                <div className="text-[10px] text-gray-500 font-mono">Full Stack & Cloud Infrastructure</div>
              </div>
            </div>

            {/* Floating Metric Badge 2 */}
            <div className="hidden sm:flex absolute -top-5 -right-5 bg-white p-3.5 rounded-2xl shadow-xl border border-gray-200 items-center gap-3 animate-float-delayed">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-gray-900">99.999% SLA Uptime</div>
                <div className="text-[10px] text-gray-500 font-mono">Distributed Systems & Security</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
