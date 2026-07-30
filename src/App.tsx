import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustMetrics } from './components/TrustMetrics';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { TechStackWall } from './components/TechStackWall';
import { OpenSource } from './components/OpenSource';
import { Blog } from './components/Blog';
import { Certifications } from './components/Certifications';
import { Awards } from './components/Awards';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      
      {/* Fixed Navbar Header */}
      <Header
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      <main>
        {/* Hero Section */}
        <Hero onOpenResumeModal={() => setResumeModalOpen(true)} />

        {/* Trust Metrics Statistics Grid */}
        <TrustMetrics />

        {/* About Engineering Journey & Philosophy */}
        <About />

        {/* Skills & Technologies Grouped */}
        <Skills />

        {/* Featured Enterprise Projects with Deep Case Studies */}
        <Projects />

        {/* Professional Work Experience Timeline */}
        <Experience />

        {/* Interactive Wall of Technologies */}
        <TechStackWall />

        {/* Open Source Packages & Contribution Heatmap */}
        <OpenSource />

        {/* Technical Articles & Built-in Reader */}
        <Blog />

        {/* Certifications & Verified Credentials */}
        <Certifications />

        {/* Awards, Speaking & Community */}
        <Awards />

        {/* Testimonials & Endorsements */}
        <Testimonials />

        {/* Contact Form & 15-min Strategy Session Booking */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Command Palette Search Modal (Cmd+K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectProject={(projectId) => {
          const el = document.getElementById('projects');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      {/* Printable / Downloadable Resume Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

    </div>
  );
}
