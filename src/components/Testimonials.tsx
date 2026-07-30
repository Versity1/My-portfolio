import React from 'react';
import { Quote, Linkedin, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50/50 border-t border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-mono font-semibold mb-3">
            <Quote className="w-3.5 h-3.5" />
            <span>Endorsements & Trust</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            What Engineering VPs & CTOs Say
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2">
            Feedback from technical leaders and executives I have collaborated with closely in production environments.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-white p-7 rounded-2xl border border-gray-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <Quote className="w-8 h-8 text-gray-200 mb-4" />
                <p className="text-sm text-gray-700 leading-relaxed italic mb-6">
                  "{test.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={test.avatarUrl}
                    alt={test.author}
                    className="w-10 h-10 rounded-full object-cover border border-gray-200"
                  />
                  <div>
                    <div className="font-bold text-gray-900 text-sm flex items-center gap-1">
                      {test.author}
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 fill-blue-500 text-white" />
                    </div>
                    <div className="text-xs text-gray-500">{test.role}, {test.company}</div>
                  </div>
                </div>

                {test.linkedInUrl && (
                  <a
                    href={test.linkedInUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 text-gray-400 hover:text-blue-600 rounded transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
