import React from 'react';
import { Trophy, Sparkles, Heart, GitBranch, Mic } from 'lucide-react';
import { AWARDS_ACHIEVEMENTS } from '../data/portfolioData';

export const Awards: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Trophy': return <Trophy className="w-5 h-5 text-amber-500" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-indigo-500" />;
      case 'Heart': return <Heart className="w-5 h-5 text-rose-500" />;
      default: return <GitBranch className="w-5 h-5 text-emerald-500" />;
    }
  };

  return (
    <section className="py-20 bg-white border-t border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono font-semibold mb-2">
            <Trophy className="w-3.5 h-3.5" />
            <span>Recognition & Keynotes</span>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Awards, Speaking & Community Leadership
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AWARDS_ACHIEVEMENTS.map((award) => (
            <div
              key={award.id}
              className="p-6 bg-gray-50/70 rounded-2xl border border-gray-200/90 hover:border-gray-300 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center shadow-2xs">
                    {getIcon(award.iconName)}
                  </div>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-gray-900 text-white">
                    {award.year}
                  </span>
                </div>

                <span className="text-[10px] font-mono font-semibold uppercase text-indigo-600 tracking-wider">
                  {award.category}
                </span>

                <h3 className="font-bold text-gray-900 text-base leading-snug mt-1 mb-2">
                  {award.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  {award.description}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-200/60 text-[11px] font-semibold text-emerald-700 bg-emerald-50/50 p-2 rounded-lg">
                Impact: {award.impact}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
