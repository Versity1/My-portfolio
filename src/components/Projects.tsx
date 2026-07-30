import React, { useState } from 'react';
import { 
  Rocket, 
  ExternalLink, 
  Github, 
  FileText, 
  Zap, 
  Shield, 
  Users, 
  Trophy, 
  Globe, 
  Brain, 
  ArrowRight,
  Layers,
  Sparkles
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { EnterpriseProject } from '../types';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<EnterpriseProject | null>(null);

  const filterTabs = [
    'All',
    'Enterprise SaaS',
    'FinTech',
    'Cloud Security',
    'AI Systems',
    'EdTech',
    'PropTech'
  ];

  const filteredProjects = FEATURED_PROJECTS.filter(project => {
    if (selectedFilter === 'All') return true;
    return project.category === selectedFilter;
  });

  const getMetricIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="w-3.5 h-3.5 text-amber-500" />;
      case 'Shield': return <Shield className="w-3.5 h-3.5 text-emerald-500" />;
      case 'Trophy': return <Trophy className="w-3.5 h-3.5 text-indigo-500" />;
      case 'Users': return <Users className="w-3.5 h-3.5 text-sky-500" />;
      case 'Globe': return <Globe className="w-3.5 h-3.5 text-blue-500" />;
      case 'Brain': return <Brain className="w-3.5 h-3.5 text-violet-500" />;
      default: return <Zap className="w-3.5 h-3.5 text-indigo-500" />;
    }
  };

  return (
    <section id="projects" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-mono font-semibold mb-3">
            <Rocket className="w-3.5 h-3.5" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Enterprise Digital Products & Systems
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2">
            Real production software serving millions of users with measurable performance improvements and battle-tested architectures.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-12">
          {filterTabs.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedFilter === filter
                  ? 'bg-gray-900 text-white shadow-sm'
                  : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200 hover:text-gray-900 border border-gray-200/60'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="space-y-12">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-lg transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12 group"
            >
              
              {/* Left Column: Visual Showcase & System Blueprint */}
              <div className="lg:col-span-5 bg-gradient-to-br from-gray-900 via-gray-950 to-indigo-950 p-6 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden min-h-[300px]">
                
                {/* Decorative Grid Lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-40 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded bg-white/10 text-white backdrop-blur-xs border border-white/10">
                      {project.badge}
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">
                      Role: {project.role}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-300 font-mono leading-relaxed mb-6">
                    {project.subtitle}
                  </p>
                </div>

                {/* ASCII Diagram Preview Visual */}
                <div className="relative z-10 bg-black/60 p-4 rounded-xl border border-white/10 font-mono text-[10px] text-gray-300 leading-snug overflow-x-auto shadow-inner">
                  <div className="text-[9px] text-indigo-400 uppercase font-semibold mb-1 flex items-center gap-1">
                    <Layers className="w-3 h-3" /> Architecture Blueprint
                  </div>
                  <pre className="text-gray-300"><code>{project.caseStudy.systemDiagramText.slice(0, 220)}...</code></pre>
                </div>

                {/* Case Study Callout */}
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="relative z-10 mt-6 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-indigo-300" />
                  <span>Inspect Architecture Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </button>

              </div>

              {/* Right Column: Narrative, Problem, Tech Stack & Metrics */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  
                  {/* Problem & Solution Paragraphs */}
                  <div className="mb-6 space-y-3">
                    <div>
                      <h4 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-wider mb-1">
                        Problem Solved
                      </h4>
                      <p className="text-sm text-gray-800 leading-relaxed font-medium">
                        {project.problemSolved}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-wider mb-1">
                        Architecture Solution
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {project.architectureSummary}
                      </p>
                    </div>
                  </div>

                  {/* Measurable Performance Metrics Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 bg-gray-50/80 p-3.5 rounded-xl border border-gray-200/70">
                    {project.metrics.map((m, i) => (
                      <div key={i} className="flex flex-col">
                        <div className="flex items-center gap-1 text-xs text-gray-500 font-mono">
                          {getMetricIcon(m.icon)}
                          <span className="truncate">{m.label}</span>
                        </div>
                        <span className="text-lg font-extrabold text-gray-900 mt-0.5">{m.value}</span>
                        <span className="text-[10px] text-gray-500 line-clamp-1">{m.change}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="mb-6">
                    <h4 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-wider mb-2">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-gray-100 text-gray-800 text-xs font-mono font-medium rounded-md border border-gray-200/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Action Buttons Footer */}
                <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="flex items-center gap-2 text-xs font-bold text-gray-900 hover:text-indigo-600 transition-colors cursor-pointer"
                  >
                    <span>Read Full Case Study & Benchmarks</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                        title="GitHub Code"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-gray-900 hover:bg-gray-800 rounded-lg shadow-xs transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Case Study Deep-Dive Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
