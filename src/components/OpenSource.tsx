import React, { useState } from 'react';
import { 
  GitBranch, 
  Star, 
  GitFork, 
  Github, 
  ExternalLink, 
  Copy, 
  Check, 
  Terminal, 
  Sparkles,
  Code
} from 'lucide-react';
import { PINNED_REPOS } from '../data/portfolioData';

export const OpenSource: React.FC = () => {
  const [activeRepoId, setActiveRepoId] = useState<string>(PINNED_REPOS[0].id);
  const [copiedCode, setCopiedCode] = useState(false);

  const activeRepo = PINNED_REPOS.find(r => r.id === activeRepoId) || PINNED_REPOS[0];

  const handleCopySnippet = () => {
    navigator.clipboard.writeText(activeRepo.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Generate a mock realistic contribution heatmap grid (52 weeks x 7 days)
  const renderContributionGrid = () => {
    const days = 140; // 20 weeks visualization
    const grid = [];
    for (let i = 0; i < days; i++) {
      // Create natural distribution of commit densities (0, 1, 2, 3, 4)
      const rand = Math.random();
      let intensity = 'bg-gray-100';
      if (rand > 0.8) intensity = 'bg-emerald-600';
      else if (rand > 0.6) intensity = 'bg-emerald-500';
      else if (rand > 0.35) intensity = 'bg-emerald-300';
      else if (rand > 0.15) intensity = 'bg-emerald-100';
      
      grid.push(
        <div 
          key={i} 
          className={`w-3 h-3 rounded-2xs ${intensity} hover:scale-125 transition-transform`} 
          title={`Day ${i+1}: Active commits`}
        />
      );
    }
    return grid;
  };

  return (
    <section id="opensource" className="py-24 bg-gray-50/50 border-t border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono font-semibold mb-3">
            <GitBranch className="w-3.5 h-3.5" />
            <span>Open Source Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Open Source Packages & GitHub Contributions
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2">
            Active maintainer of open source Python, TypeScript, and Kubernetes libraries downloaded over 120,000 times globally.
          </p>
        </div>

        {/* GitHub Contribution Heatmap Showcase Card */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-2xs mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <Github className="w-6 h-6 text-gray-900" />
              <div>
                <h3 className="text-base font-bold text-gray-900">3,420 Contributions in 2025 - 2026</h3>
                <p className="text-xs text-gray-500 font-mono">github.com/alexrivers • Committing daily</p>
              </div>
            </div>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors w-fit"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Follow on GitHub</span>
            </a>
          </div>

          {/* Visual Heatmap Grid */}
          <div className="overflow-x-auto pb-2">
            <div className="grid grid-rows-7 grid-flow-col gap-1.5 w-max">
              {renderContributionGrid()}
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 mt-3">
            <span>Jan 2025</span>
            <div className="flex items-center gap-1">
              <span>Less</span>
              <span className="w-2.5 h-2.5 rounded-2xs bg-gray-100" />
              <span className="w-2.5 h-2.5 rounded-2xs bg-emerald-100" />
              <span className="w-2.5 h-2.5 rounded-2xs bg-emerald-300" />
              <span className="w-2.5 h-2.5 rounded-2xs bg-emerald-500" />
              <span className="w-2.5 h-2.5 rounded-2xs bg-emerald-600" />
              <span>More</span>
            </div>
            <span>Jul 2026</span>
          </div>
        </div>

        {/* Pinned Repositories & Interactive Code Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Repos List */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-wider mb-2">
              Featured Repositories
            </h3>

            {PINNED_REPOS.map((repo) => (
              <div
                key={repo.id}
                onClick={() => setActiveRepoId(repo.id)}
                className={`p-5 rounded-xl border transition-all cursor-pointer ${
                  activeRepoId === repo.id
                    ? 'bg-white border-gray-900 shadow-md ring-1 ring-gray-900'
                    : 'bg-white/80 border-gray-200 hover:border-gray-300 hover:bg-white shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${repo.languageColor}`} />
                    <h4 className="font-bold text-gray-900 text-sm font-mono">{repo.name}</h4>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-gray-500">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {repo.stars.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3.5 h-3.5 text-gray-400" />
                      {repo.forks}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 line-clamp-2 mb-3 leading-relaxed">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-1">
                  {repo.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Live Repository Code Viewer */}
          <div className="lg:col-span-7 bg-gray-950 text-gray-100 rounded-2xl border border-gray-800 shadow-xl overflow-hidden font-mono text-xs">
            
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-gray-900 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-gray-200">{activeRepo.name}</span>
                <span className="text-[10px] text-gray-500 font-normal">sample_usage.py</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopySnippet}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-gray-800 hover:bg-gray-700 text-gray-300 transition-colors cursor-pointer text-[11px]"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                </button>

                <a
                  href={activeRepo.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 text-gray-400 hover:text-white rounded transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Code Body */}
            <div className="p-6 overflow-x-auto max-h-[380px] leading-relaxed text-gray-200">
              <pre><code>{activeRepo.codeSnippet}</code></pre>
            </div>

            {/* Footer */}
            <div className="px-5 py-2.5 bg-gray-900/90 border-t border-gray-800 flex items-center justify-between text-[11px] text-gray-400">
              <span>Primary Language: {activeRepo.primaryLanguage}</span>
              <span>PyPI / npm Published</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
