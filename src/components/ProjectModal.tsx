import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Github, 
  Zap, 
  Shield, 
  CheckCircle2, 
  Copy, 
  Check, 
  Terminal, 
  Cpu,
  Layers,
  BarChart3,
  Rocket
} from 'lucide-react';
import { EnterpriseProject } from '../types';

interface ProjectModalProps {
  project: EnterpriseProject | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [copiedCode, setCopiedCode] = useState(false);

  if (!project) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(project.caseStudy.apiSampleSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gray-900/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-4xl max-h-[90vh] overflow-y-auto relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header Bar */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-gray-900 text-white">
              {project.badge}
            </span>
            <h2 className="text-lg font-bold text-gray-900 tracking-tight">{project.title} — Deep Case Study</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Executive Summary Box */}
          <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100">
            <h3 className="text-sm font-mono font-bold uppercase text-indigo-900 mb-2 flex items-center gap-2">
              <Rocket className="w-4 h-4 text-indigo-600" />
              <span>Executive Summary & Impact</span>
            </h3>
            <p className="text-sm text-gray-800 leading-relaxed font-medium">
              {project.caseStudy.executiveSummary}
            </p>
          </div>

          {/* Key Performance Metrics */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-wider mb-3">
              Production Benchmarks & Verified Results
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.metrics.map((metric, i) => (
                <div key={i} className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div className="text-2xl font-extrabold text-gray-900">{metric.value}</div>
                  <div className="text-xs font-bold text-gray-800 mt-0.5">{metric.label}</div>
                  <div className="text-[10px] text-gray-500 font-mono mt-1">{metric.change}</div>
                </div>
              ))}
            </div>
          </div>

          {/* System Architecture ASCII/Diagram Box */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-gray-600" />
                <span>System Architecture Overview</span>
              </h3>
              <span className="text-[10px] font-mono text-gray-500">Event Stream Topology</span>
            </div>
            
            <div className="bg-gray-950 text-gray-200 p-5 rounded-xl font-mono text-xs overflow-x-auto border border-gray-800 leading-relaxed shadow-inner">
              <pre><code>{project.caseStudy.systemDiagramText}</code></pre>
            </div>
          </div>

          {/* Code Implementation Sample */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4 text-gray-600" />
                <span>Core Implementation Snippet</span>
              </h3>
              
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 text-xs font-mono text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-2.5 py-1 rounded cursor-pointer transition-colors"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>

            <div className="bg-gray-900 text-gray-100 p-5 rounded-xl font-mono text-xs overflow-x-auto border border-gray-800">
              <pre><code>{project.caseStudy.apiSampleSnippet}</code></pre>
            </div>
          </div>

          {/* Performance Benchmarks Table */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-wider mb-3">
              Performance Load Testing
            </h3>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 font-mono text-[11px]">
                  <tr>
                    <th className="p-3">Benchmark Metric</th>
                    <th className="p-3">Measured Result</th>
                    <th className="p-3">Test Conditions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-mono">
                  {project.caseStudy.benchmarks.map((b, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/80">
                      <td className="p-3 font-semibold text-gray-900">{b.name}</td>
                      <td className="p-3 text-emerald-600 font-bold">{b.score}</td>
                      <td className="p-3 text-gray-500">{b.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Challenges Solved */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-wider mb-3">
              Engineering Challenges & Solutions
            </h3>
            <div className="space-y-2">
              {project.challenges.map((challenge, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-lg bg-gray-50 border border-gray-100 text-xs text-gray-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{challenge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div className="pt-4 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span key={tech} className="px-2.5 py-1 bg-gray-100 text-gray-800 text-xs font-mono font-medium rounded-md">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>View Repository</span>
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
                  <span>Live Production Demo</span>
                </a>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
