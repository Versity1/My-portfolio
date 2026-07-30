import React from 'react';
import { X, Calendar, Clock, Tag, Share2, ArrowLeft } from 'lucide-react';
import { BlogArticle } from '../types';

interface ArticleModalProps {
  article: BlogArticle | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gray-900/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-3xl max-h-[90vh] overflow-y-auto relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Articles</span>
          </button>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Article Body */}
        <div className="p-6 sm:p-10 space-y-6">
          
          {/* Article Category & Date */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-gray-500">
            <span className="px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200/80">
              {article.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              {article.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              {article.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
            {article.title}
          </h1>

          {/* Author info */}
          <div className="flex items-center gap-3 py-4 border-y border-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" 
              alt="Alex Rivers"
              className="w-10 h-10 rounded-full object-cover border border-gray-200"
            />
            <div>
              <div className="text-sm font-bold text-gray-900">Alex Rivers</div>
              <div className="text-xs text-gray-500 font-mono">Senior Full Stack & Cloud Architect</div>
            </div>
          </div>

          {/* Article Text */}
          <div className="prose prose-gray max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-indigo-600 text-gray-700 text-sm sm:text-base leading-relaxed space-y-4">
            {article.contentMarkdown.split('\n\n').map((paragraph, i) => {
              if (paragraph.startsWith('# ')) {
                return <h2 key={i} className="text-xl font-extrabold text-gray-900 mt-6 mb-2">{paragraph.replace('# ', '')}</h2>;
              }
              if (paragraph.startsWith('## ')) {
                return <h3 key={i} className="text-lg font-bold text-gray-900 mt-5 mb-2">{paragraph.replace('## ', '')}</h3>;
              }
              if (paragraph.startsWith('### ')) {
                return <h4 key={i} className="text-base font-bold text-gray-900 mt-4 mb-2">{paragraph.replace('### ', '')}</h4>;
              }
              if (paragraph.startsWith('```')) {
                const codeContent = paragraph.replace(/```[a-z]*/, '').replace(/```$/, '').trim();
                return (
                  <pre key={i} className="bg-gray-950 text-gray-100 p-4 rounded-xl font-mono text-xs overflow-x-auto my-4 border border-gray-800">
                    <code>{codeContent}</code>
                  </pre>
                );
              }
              return <p key={i}>{paragraph}</p>;
            })}
          </div>

          {/* Tags Footer */}
          <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center gap-2">
            <Tag className="w-4 h-4 text-gray-400" />
            {article.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-mono rounded">
                #{tag}
              </span>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};
