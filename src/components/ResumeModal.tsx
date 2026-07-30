import React from 'react';
import { X, Download, Printer, ExternalLink, Mail, MapPin, Globe, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO, WORK_EXPERIENCE, CERTIFICATIONS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gray-900/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-4xl max-h-[92vh] overflow-y-auto relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Sticky Header Actions */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-gray-200 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-gray-900 text-white">
              Curriculum Vitae
            </span>
            <span className="text-sm font-bold text-gray-900">{PERSONAL_INFO.name} — Resume</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document Sheet */}
        <div className="p-8 sm:p-12 space-y-8 font-sans text-gray-900 leading-relaxed">
          
          {/* Header Section */}
          <div className="border-b border-gray-200 pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{PERSONAL_INFO.name}</h1>
              <p className="text-sm font-mono font-bold text-indigo-600 mt-0.5">{PERSONAL_INFO.title}</p>
              <p className="text-xs text-gray-500 mt-1">{PERSONAL_INFO.location}</p>
            </div>

            <div className="text-xs font-mono text-gray-600 space-y-1 sm:text-right">
              <div>Email: {PERSONAL_INFO.email}</div>
              <div>GitHub: {PERSONAL_INFO.github}</div>
              <div>LinkedIn: {PERSONAL_INFO.linkedin}</div>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-2">
              Executive Summary
            </h2>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              {PERSONAL_INFO.shortBio} Proven history of designing zero-downtime microservices, scaling PostgreSQL & Redis datastores to millions of events, and delivering high-performance React frontends.
            </p>
          </div>

          {/* Core Technical Stack Matrix */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-3">
              Core Technical Competencies
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                <span className="font-bold text-gray-900 block mb-0.5">Backend & APIs</span>
                <span className="text-gray-600">Python, Django, FastAPI, Django Ninja, Node.js, Go</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                <span className="font-bold text-gray-900 block mb-0.5">Frontend & State</span>
                <span className="text-gray-600">React 19, TypeScript, Next.js App Router, Tailwind</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                <span className="font-bold text-gray-900 block mb-0.5">Databases & Caching</span>
                <span className="text-gray-600">PostgreSQL, PostGIS, Redis, TimescaleDB, Qdrant</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                <span className="font-bold text-gray-900 block mb-0.5">Cloud & DevOps</span>
                <span className="text-gray-600">Docker, Kubernetes (EKS/GKE), GCP, AWS, Helm</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                <span className="font-bold text-gray-900 block mb-0.5">AI & Search</span>
                <span className="text-gray-600">Gemini 2.5 API, RAG, Function Calling, Embeddings</span>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                <span className="font-bold text-gray-900 block mb-0.5">Architecture</span>
                <span className="text-gray-600">Domain-Driven Design, Event Loops, Microservices</span>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-4">
              Professional Work History
            </h2>

            <div className="space-y-6">
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="border-b border-gray-100 pb-5 last:border-none">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-gray-900 text-sm">{exp.role} @ <span className="text-indigo-600">{exp.company}</span></h3>
                    <span className="text-xs font-mono font-semibold text-gray-500">{exp.period}</span>
                  </div>

                  <p className="text-xs text-gray-600 mb-2">{exp.summary}</p>

                  <ul className="space-y-1 text-xs text-gray-700 list-disc list-inside">
                    {exp.keyImpact.map((impact, idx) => (
                      <li key={idx}>{impact}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-3">
              Verified Certifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="p-2.5 bg-gray-50 rounded-lg border border-gray-200 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-gray-900">{cert.title}</div>
                    <div className="text-gray-500 text-[10px]">{cert.issuer}</div>
                  </div>
                  <span className="text-[10px] text-gray-400">{cert.issueDate}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
