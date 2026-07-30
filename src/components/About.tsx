import React from 'react';
import { 
  Shield, 
  Globe, 
  Users, 
  CheckCircle2, 
  Terminal, 
  Coffee, 
  Compass, 
  Cpu, 
  Code2,
  Zap,
  ArrowRight
} from 'lucide-react';
import { ABOUT_STORY } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-mono font-semibold mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Engineering Story & Craft</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            How I Build Software That Stands the Test of Scale
          </h2>
          <p className="text-gray-600 text-base mt-3 leading-relaxed">
            I don't just write code—I design resilient digital ecosystems that directly power business growth, maintain zero data corruption, and deliver sub-second user experiences.
          </p>
        </div>

        {/* Narrative & Philosophy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left: Authentic Narrative Story */}
          <div className="lg:col-span-7 space-y-6 text-gray-700 leading-relaxed text-base">
            <div className="p-6 bg-gray-50/80 rounded-2xl border border-gray-200/80 space-y-4">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2.5">
                <Coffee className="w-5 h-5 text-amber-600" />
                <span>The Journey From Low-Level Sockets to Cloud Architectures</span>
              </h3>
              
              <p>
                My passion for software engineering didn't begin with frameworks or UI libraries; it started in 2018 while debugging low-level C socket parsers and Linux kernel memory bottlenecks. That early exposure to byte alignment, TCP window sizes, and CPU cache misses shaped how I evaluate every line of code I write today.
              </p>

              <p>
                Over the past 8 years, I've transitioned from building async Python microservices at scale to architecting multi-region PostgreSQL clusters and leading cross-functional teams at top-tier companies like <strong className="text-gray-900">Vercel</strong> and <strong className="text-gray-900">Stripe</strong>.
              </p>

              <p>
                I specialize in bridging the gap between deep backend infrastructure (<strong className="text-gray-900">Django, FastAPI, PostgreSQL, Kubernetes</strong>) and responsive, pixel-perfect user interfaces (<strong className="text-gray-900">React 19, Next.js, TypeScript</strong>).
              </p>
            </div>

            {/* Quick Core Strengths Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-200/60">
                <div className="text-xs font-mono font-bold uppercase text-emerald-800 mb-1">Backend Focus</div>
                <div className="text-sm font-semibold text-gray-900">Async Python, FastAPI, Django Ninja, PostgreSQL, Redis, Event Loops</div>
              </div>

              <div className="p-4 bg-sky-50/50 rounded-xl border border-sky-200/60">
                <div className="text-xs font-mono font-bold uppercase text-sky-800 mb-1">Frontend Focus</div>
                <div className="text-sm font-semibold text-gray-900">React 19, Server Components, TypeScript, Virtualized Canvases, Tailwind</div>
              </div>
            </div>
          </div>

          {/* Right: Architectural Principles Cards */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-mono font-bold uppercase text-gray-400 tracking-wider mb-2">
              Engineering Principles
            </h3>

            {ABOUT_STORY.philosophy.map((principle, idx) => (
              <div 
                key={idx}
                className="p-5 bg-white rounded-xl border border-gray-200 shadow-2xs hover:shadow-md hover:border-gray-300 transition-all group"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-gray-100 text-gray-800 flex items-center justify-center shrink-0 group-hover:bg-gray-900 group-hover:text-white transition-colors">
                    {idx === 0 && <Shield className="w-5 h-5 text-indigo-600 group-hover:text-indigo-300" />}
                    {idx === 1 && <Zap className="w-5 h-5 text-emerald-600 group-hover:text-emerald-300" />}
                    {idx === 2 && <Globe className="w-5 h-5 text-sky-600 group-hover:text-sky-300" />}
                    {idx === 3 && <Users className="w-5 h-5 text-rose-600 group-hover:text-rose-300" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-base">{principle.title}</h4>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{principle.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Career Growth Timeline */}
        <div className="pt-12 border-t border-gray-100">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h3 className="text-2xl font-bold text-gray-900">Career Evolution & Milestones</h3>
            <p className="text-xs text-gray-500 font-mono mt-1">A timeline of technical leadership and system evolution</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {ABOUT_STORY.journey.map((item, index) => (
              <div 
                key={index} 
                className="bg-gray-50 p-5 rounded-2xl border border-gray-200/80 relative hover:border-indigo-300 hover:bg-indigo-50/20 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-gray-900 text-white group-hover:bg-indigo-600 transition-colors">
                    {item.year}
                  </span>
                  <Terminal className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                </div>
                <h4 className="font-bold text-gray-900 text-sm mb-2">{item.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
