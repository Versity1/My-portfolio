import React, { useState } from 'react';
import { 
  Send, 
  Mail, 
  MapPin, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Github, 
  Linkedin, 
  Twitter, 
  Sparkles,
  Check
} from 'lucide-react';
import { PERSONAL_INFO, CALENDAR_SLOTS } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Senior/Staff Role Inquiry',
    message: '',
    selectedSlot: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold mb-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{PERSONAL_INFO.availabilityStatus}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Let's Build Something Exceptional Together
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2">
            Whether you're looking for a Staff Engineer, Cloud System Architect, or technical advisory for your platform, I'd love to connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & 15-min Strategy Call Slot Picker */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Status Box */}
            <div className="p-6 bg-gray-50/80 rounded-2xl border border-gray-200/90 space-y-4">
              <h3 className="text-base font-bold text-gray-900">Direct Engineering Channels</h3>
              
              <div className="space-y-3 text-xs text-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gray-400">Direct Email</div>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="font-bold text-gray-900 hover:text-indigo-600">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gray-400">Location</div>
                    <div className="font-semibold text-gray-800">{PERSONAL_INFO.location}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gray-400">Response Time</div>
                    <div className="font-semibold text-gray-800">Usually within 2–4 business hours</div>
                  </div>
                </div>
              </div>

              {/* Social Links Bar */}
              <div className="pt-4 border-t border-gray-200 flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg text-gray-700 transition-colors"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg text-gray-700 transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4 text-blue-600" />
                </a>

                <a
                  href={PERSONAL_INFO.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg text-gray-700 transition-colors"
                  title="Twitter"
                >
                  <Twitter className="w-4 h-4 text-sky-500" />
                </a>
              </div>
            </div>

            {/* Interactive 15-min Strategy Call Slot Picker */}
            <div className="p-6 bg-white rounded-2xl border border-gray-200 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-indigo-600" />
                  <span>Book 15-Min Strategy Session</span>
                </h3>
                <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-semibold">
                  Instant Schedule
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-4">
                Select an open time slot below to reserve a quick 1:1 strategy discussion regarding your tech stack or hiring timeline:
              </p>

              <div className="grid grid-cols-2 gap-2">
                {CALENDAR_SLOTS.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => setFormData({ ...formData, selectedSlot: `${slot.date} @ ${slot.time}` })}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.selectedSlot === `${slot.date} @ ${slot.time}`
                        ? 'bg-gray-900 text-white border-gray-900 shadow-xs'
                        : 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="text-[11px] font-bold">{slot.date}</div>
                    <div className="text-xs font-mono">{slot.time}</div>
                  </button>
                ))}
              </div>

              {formData.selectedSlot && (
                <div className="mt-3 text-xs text-emerald-700 font-medium flex items-center gap-1.5 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Selected: {formData.selectedSlot}</span>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-gray-200 shadow-md">
            {submitted ? (
              <div className="p-8 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Message Received!</h3>
                <p className="text-sm text-gray-600 max-w-md mx-auto">
                  Thank you for reaching out, <strong className="text-gray-900">{formData.name}</strong>. I've received your message and will get back to you within 2-4 business hours.
                </p>
                {formData.selectedSlot && (
                  <div className="text-xs font-mono text-indigo-700 bg-indigo-50 p-3 rounded-xl border border-indigo-200 w-fit mx-auto">
                    Calendar Hold Confirmed for: {formData.selectedSlot}
                  </div>
                )}
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: 'Senior/Staff Role Inquiry', message: '', selectedSlot: '' });
                  }}
                  className="px-4 py-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer mt-4"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-gray-900">Send a Direct Message</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-gray-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@company.com"
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-gray-700 mb-1">
                    Subject / Topic *
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:bg-white"
                  >
                    <option value="Senior/Staff Role Inquiry">Full-time Senior / Staff Engineer Opportunity</option>
                    <option value="Cloud Architecture Consulting">Cloud System Architecture Consulting</option>
                    <option value="AI Integration & RAG">AI Integration & RAG Advisory</option>
                    <option value="Speaking / Technical Keynote">Conference Keynote / Workshop</option>
                    <option value="General Engineering Chat">General Engineering Connect</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-gray-700 mb-1">
                    Project Details & Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me a bit about your product scope, tech stack, or engineering team goals..."
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-semibold text-white bg-gray-900 hover:bg-gray-800 shadow-md transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Transmitting message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Direct Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
