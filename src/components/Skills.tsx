import React, { useState } from 'react';
import { 
  Code, 
  Database, 
  Zap, 
  Terminal, 
  Cpu, 
  Layout, 
  FileCode, 
  Globe, 
  Palette, 
  Box, 
  Server, 
  Cloud, 
  CloudRain, 
  Sparkles, 
  GitMerge, 
  Search, 
  Filter,
  Check,
  Brain
} from 'lucide-react';
import { TECH_SKILLS } from '../data/portfolioData';
import { TechCategory } from '../types';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'Backend',
    'Frontend',
    'Databases',
    'DevOps',
    'Cloud',
    'AI',
    'Architecture'
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return <Code className="w-5 h-5" />;
      case 'Database': return <Database className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Terminal': return <Terminal className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Layout': return <Layout className="w-5 h-5" />;
      case 'FileCode': return <FileCode className="w-5 h-5" />;
      case 'Globe': return <Globe className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      case 'Box': return <Box className="w-5 h-5" />;
      case 'Server': return <Server className="w-5 h-5" />;
      case 'Cloud': return <Cloud className="w-5 h-5" />;
      case 'CloudRain': return <CloudRain className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'GitMerge': return <GitMerge className="w-5 h-5" />;
      case 'Brain': return <Brain className="w-5 h-5" />;
      default: return <Code className="w-5 h-5" />;
    }
  };

  const filteredSkills = TECH_SKILLS.filter(skill => {
    const matchesCategory = activeCategory === 'All' || skill.category === activeCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-24 bg-gray-50/50 border-t border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Mastery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Specialized Tech Stack & Expertise
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2">
            Engineered with deep hands-on production experience in high-concurrency systems, microservices, and modern web applications.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-200/80">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gray-900 text-white shadow-2xs'
                    : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technology..."
              className="w-full pl-9 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="bg-white p-6 rounded-2xl border border-gray-200/90 shadow-2xs hover:shadow-md hover:border-gray-300 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${skill.color} transition-transform group-hover:scale-110`}>
                      {getIcon(skill.iconName)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-base">{skill.name}</h3>
                      <span className="text-[11px] font-mono text-gray-400 uppercase tracking-wider">{skill.category}</span>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700">
                    {skill.experienceLevel}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  {skill.description}
                </p>
              </div>

              {/* Bottom stats row */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-mono text-gray-500">
                <div className="flex items-center gap-1 text-gray-700 font-semibold">
                  <span>{skill.yearsUsing} Years Active Production</span>
                </div>

                {skill.featured && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-semibold">
                    Core Stack
                  </span>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
