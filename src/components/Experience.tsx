import React from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { WORK_EXPERIENCE } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-gray-50/50 border-t border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 border border-violet-200 text-violet-800 text-xs font-mono font-semibold mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career History</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Professional Leadership & Work Experience
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2">
            Track record of driving architectural transformations, building staff engineering cultures, and delivering business value at industry-defining software organizations.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-8 relative">
          
          {/* Vertical Connecting Line */}
          <div className="absolute left-6 sm:left-8 top-4 bottom-4 w-0.5 bg-gray-200 pointer-events-none" />

          {WORK_EXPERIENCE.map((exp) => (
            <div 
              key={exp.id}
              className="relative pl-14 sm:pl-20 group"
            >
              
              {/* Company Badge Circle Marker */}
              <div className={`absolute left-0 top-1 w-12 h-12 rounded-xl ${exp.logoBg} flex items-center justify-center font-bold text-sm shadow-md ring-4 ring-white z-10 transition-transform group-hover:scale-110`}>
                {exp.logoText}
              </div>

              {/* Content Card */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/90 shadow-2xs hover:shadow-md hover:border-gray-300 transition-all">
                
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-4 border-b border-gray-100">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 tracking-tight">{exp.role}</h3>
                    <div className="text-sm font-semibold text-gray-700 mt-0.5">{exp.company}</div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-gray-500">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 text-gray-800 font-semibold w-fit">
                      <Calendar className="w-3.5 h-3.5 text-gray-500" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1 text-gray-400">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                  {exp.summary}
                </p>

                {/* Measurable Achievements Bullet Grid */}
                <div className="mb-6 space-y-2.5">
                  <h4 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-wider">
                    Key Technical Impact & Accomplishments
                  </h4>
                  {exp.keyImpact.map((impact, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-800 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{impact}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-mono text-gray-400 mr-1">Stack:</span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 bg-gray-100 text-gray-700 text-xs font-mono rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
