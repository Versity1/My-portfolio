import React from 'react';
import { Github, Linkedin, Twitter, Mail, Heart, Terminal, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-950 text-gray-400 py-16 border-t border-gray-900 font-sans text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-gray-900">
          
          {/* Brand & Motto */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white text-gray-950 flex items-center justify-center font-mono font-bold text-sm">
                AR
              </div>
              <span className="font-bold text-white text-base">Alex Rivers</span>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              Crafting resilient digital software with clarity, precision, and architectural discipline.
            </p>

            <div className="text-[11px] font-mono text-gray-500 pt-1">
              San Francisco, CA • Available Worldwide
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-4 space-y-2">
            <div className="text-xs font-mono font-semibold uppercase text-gray-200 tracking-wider">
              Navigation
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium">
              <a href="#about" className="hover:text-white transition-colors">About Story</a>
              <a href="#skills" className="hover:text-white transition-colors">Tech Skills</a>
              <a href="#projects" className="hover:text-white transition-colors">Featured Projects</a>
              <a href="#experience" className="hover:text-white transition-colors">Work History</a>
              <a href="#opensource" className="hover:text-white transition-colors">Open Source</a>
              <a href="#blog" className="hover:text-white transition-colors">Technical Articles</a>
              <a href="#contact" className="hover:text-white transition-colors">Strategy Session</a>
            </div>
          </div>

          {/* Connect & Top */}
          <div className="md:col-span-3 space-y-3 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-semibold uppercase text-gray-200 tracking-wider mb-2">
                Connect
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-2 rounded-lg bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Back to Top</span>
            </button>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 font-mono text-[11px]">
          <div>
            © {new Date().getFullYear()} Alex Rivers. All rights reserved.
          </div>

          <div className="flex items-center gap-1.5">
            <span>Built with React 19, TypeScript, Python & Tailwind CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
