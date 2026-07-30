import React from 'react';
import { 
  Terminal, 
  Rocket, 
  Users, 
  Brain, 
  GitBranch, 
  Globe, 
  Heart,
  TrendingUp,
  ShieldAlert
} from 'lucide-react';
import { TRUST_METRICS } from '../data/portfolioData';

export const TrustMetrics: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal': return <Terminal className="w-5 h-5" />;
      case 'Rocket': return <Rocket className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'Brain': return <Brain className="w-5 h-5" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5" />;
      case 'Globe': return <Globe className="w-5 h-5" />;
      case 'Heart': return <Heart className="w-5 h-5" />;
      default: return <TrendingUp className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-12 bg-gray-50/70 border-y border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600">
              Proven Track Record
            </h2>
            <p className="text-lg font-extrabold text-gray-900 tracking-tight mt-0.5">
              Engineering Impact & Scale by the Numbers
            </p>
          </div>
          <div className="text-xs text-gray-500 font-mono flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-gray-200 w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Production Verified Metrics</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          {TRUST_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="bg-white p-4 rounded-xl border border-gray-200/90 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${metric.color} transition-transform group-hover:scale-110`}>
                  {getIcon(metric.iconName)}
                </div>
                <div className="text-2xl lg:text-3xl font-extrabold text-gray-900 tracking-tight font-sans">
                  {metric.value.toLocaleString()}{metric.suffix}
                </div>
                <div className="text-xs font-bold text-gray-800 mt-1 leading-snug">
                  {metric.label}
                </div>
              </div>
              <div className="text-[10px] text-gray-500 font-mono mt-2 pt-2 border-t border-gray-100 line-clamp-1">
                {metric.sublabel}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
