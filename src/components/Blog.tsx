import React, { useState } from 'react';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Sparkles,
  Tag
} from 'lucide-react';
import { BLOG_ARTICLES } from '../data/portfolioData';
import { BlogArticle } from '../types';
import { ArticleModal } from './ArticleModal';

export const Blog: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  return (
    <section id="blog" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-mono font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Technical Writing & Architecture Notes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Articles & Engineering Insights
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2">
            In-depth guides on scaling backend services, distributed systems, and modern React performance architecture.
          </p>
        </div>

        {/* Articles Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_ARTICLES.map((article) => (
            <div
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="bg-white p-6 sm:p-7 rounded-2xl border border-gray-200/90 shadow-2xs hover:shadow-lg hover:border-indigo-200 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                
                {/* Header row */}
                <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-4">
                  <span className="px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200/80">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 tracking-tight group-hover:text-indigo-600 transition-colors leading-snug mb-3">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs text-gray-600 leading-relaxed mb-6 line-clamp-3">
                  {article.excerpt}
                </p>

              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-medium text-gray-500">
                <span className="flex items-center gap-1 text-gray-400 font-mono text-[11px]">
                  <Calendar className="w-3.5 h-3.5" />
                  {article.date}
                </span>

                <span className="flex items-center gap-1 text-gray-900 font-bold group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight className="w-3.5 h-3.5 text-indigo-600" />
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Full Article Reader Modal */}
      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </section>
  );
};
