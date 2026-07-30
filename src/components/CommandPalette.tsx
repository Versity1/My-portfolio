import React, { useState, useEffect } from 'react';
import { 
  Search, 
  X, 
  Rocket, 
  Code, 
  BookOpen, 
  FileText, 
  Mail, 
  Github, 
  Linkedin, 
  ArrowRight,
  Terminal,
  Sparkles
} from 'lucide-react';
import { FEATURED_PROJECTS, TECH_SKILLS, BLOG_ARTICLES } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
  onOpenResumeModal: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  onOpenResumeModal,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProjects = FEATURED_PROJECTS.filter(p => 
    p.title.toLowerCase().includes(query.toLowerCase()) || 
    p.techStack.some(t => t.toLowerCase().includes(query.toLowerCase())) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredSkills = TECH_SKILLS.filter(s => 
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredArticles = BLOG_ARTICLES.filter(a => 
    a.title.toLowerCase().includes(query.toLowerCase()) ||
    a.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-gray-900/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-gray-100 bg-gray-50/50">
          <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, skills, articles, or commands..."
            className="w-full text-sm font-medium text-gray-900 placeholder-gray-400 bg-transparent border-none outline-none focus:ring-0"
            autoFocus
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 text-gray-400 hover:text-gray-600 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block ml-2 px-2 py-0.5 text-[10px] font-mono text-gray-400 bg-gray-100 border border-gray-200 rounded">
            ESC
          </kbd>
        </div>

        {/* Results Scroll View */}
        <div className="p-3 overflow-y-auto space-y-4 divide-y divide-gray-100 text-sm">
          {/* Quick Actions */}
          {!query && (
            <div>
              <div className="px-2 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-gray-400">
                Quick Actions
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-1">
                <button
                  onClick={() => {
                    onClose();
                    onOpenResumeModal();
                  }}
                  className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-100 text-left text-gray-700 font-medium cursor-pointer transition-colors"
                >
                  <FileText className="w-4 h-4 text-indigo-600" />
                  <span>View Full Resume</span>
                </button>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-100 text-left text-gray-700 font-medium transition-colors"
                >
                  <Mail className="w-4 h-4 text-emerald-600" />
                  <span>Book 15-min Strategy Call</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-100 text-left text-gray-700 font-medium transition-colors"
                >
                  <Github className="w-4 h-4 text-gray-800" />
                  <span>GitHub Profile</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-100 text-left text-gray-700 font-medium transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-blue-600" />
                  <span>LinkedIn Network</span>
                </a>
              </div>
            </div>
          )}

          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div className="pt-2">
              <div className="px-2 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-gray-400">
                Projects ({filteredProjects.length})
              </div>
              <div className="space-y-1 mt-1">
                {filteredProjects.slice(0, 4).map((project) => (
                  <button
                    key={project.id}
                    onClick={() => {
                      onClose();
                      onSelectProject(project.id);
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 text-left group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-md bg-gray-100 text-gray-700 flex items-center justify-center font-mono text-xs font-semibold group-hover:bg-gray-900 group-hover:text-white transition-colors">
                        <Rocket className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{project.title}</div>
                        <div className="text-xs text-gray-500 line-clamp-1">{project.subtitle}</div>
                      </div>
                    </div>
                    <span className="text-xs text-indigo-600 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Case Study <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {filteredSkills.length > 0 && (
            <div className="pt-2">
              <div className="px-2 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-gray-400">
                Skills & Tech Stack ({filteredSkills.length})
              </div>
              <div className="grid grid-cols-2 gap-1 mt-1">
                {filteredSkills.slice(0, 6).map((skill) => (
                  <a
                    key={skill.id}
                    href="#skills"
                    onClick={onClose}
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-100 text-gray-800 transition-colors"
                  >
                    <Code className="w-4 h-4 text-gray-400" />
                    <div className="flex flex-col">
                      <span className="font-medium text-xs text-gray-900">{skill.name}</span>
                      <span className="text-[10px] text-gray-400 font-mono">{skill.category} • {skill.yearsUsing}y</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Articles */}
          {filteredArticles.length > 0 && (
            <div className="pt-2">
              <div className="px-2 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-gray-400">
                Articles & Thoughts ({filteredArticles.length})
              </div>
              <div className="space-y-1 mt-1">
                {filteredArticles.map((article) => (
                  <a
                    key={article.id}
                    href="#blog"
                    onClick={onClose}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 text-gray-800 transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div className="flex flex-col">
                      <span className="font-medium text-xs text-gray-900 line-clamp-1">{article.title}</span>
                      <span className="text-[10px] text-gray-400 font-mono">{article.date} • {article.readTime}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* No results state */}
          {query && filteredProjects.length === 0 && filteredSkills.length === 0 && filteredArticles.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              <Terminal className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="font-medium text-gray-700 text-sm">No results found for "{query}"</p>
              <p className="text-xs text-gray-400 mt-1">Try searching for Python, React, Inventory, AWS, or Architecture.</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-mono">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>Interactive Portfolio Search</span>
          </div>
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
          </div>
        </div>
      </div>
    </div>
  );
};
