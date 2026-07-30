import React from 'react';
import { 
  ShieldCheck, 
  ExternalLink, 
  CheckCircle2, 
  Award,
  Cloud,
  CloudRain,
  Server,
  Shield
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const getCertIcon = (iconName: string) => {
    switch (iconName) {
      case 'CloudRain': return <CloudRain className="w-5 h-5" />;
      case 'Cloud': return <Cloud className="w-5 h-5" />;
      case 'Server': return <Server className="w-5 h-5" />;
      case 'Shield': return <Shield className="w-5 h-5" />;
      default: return <ShieldCheck className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-20 bg-gray-50/50 border-t border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Industry Credentials</span>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Certifications & Standards
            </h2>
          </div>

          <span className="text-xs font-mono text-gray-500">
            AWS • Google Cloud • CNCF Kubernetes • Security+
          </span>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="bg-white p-6 rounded-2xl border border-gray-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${cert.badgeColor}`}>
                    {getCertIcon(cert.iconName)}
                  </div>
                  <span className="text-[10px] font-mono text-gray-400">
                    {cert.issueDate}
                  </span>
                </div>

                <h3 className="font-bold text-gray-900 text-base leading-snug mb-1">
                  {cert.title}
                </h3>
                <div className="text-xs font-semibold text-gray-600 mb-3">
                  Issuer: {cert.issuer}
                </div>

                <div className="space-y-1 mb-4">
                  <div className="text-[11px] font-mono uppercase text-gray-400 font-semibold">Skills Validated</div>
                  <div className="flex flex-wrap gap-1">
                    {cert.skillsValidated.map((skill) => (
                      <span key={skill} className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-mono text-gray-400">
                <span className="truncate">ID: {cert.credentialId}</span>
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 shrink-0"
                >
                  Verify <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
