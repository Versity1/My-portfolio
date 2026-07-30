import React, { useState } from 'react';
import { 
  Layers, 
  Code2, 
  Cpu, 
  Database, 
  Cloud, 
  Terminal, 
  Sparkles, 
  CheckCircle2,
  Shield,
  Zap
} from 'lucide-react';

interface TechItem {
  name: string;
  category: 'Languages' | 'Frameworks' | 'Databases' | 'Cloud' | 'DevOps' | 'Testing' | 'Monitoring' | 'AI';
  proficiency: number; // Percentage
  experience: string;
  iconText: string;
  popularFor: string;
}

export const TechStackWall: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const techWall: TechItem[] = [
    // Languages
    { name: 'Python', category: 'Languages', proficiency: 98, experience: '8 yrs', iconText: 'PY', popularFor: 'Async backends, AsyncIO, Data pipelines' },
    { name: 'TypeScript', category: 'Languages', proficiency: 95, experience: '6 yrs', iconText: 'TS', popularFor: 'Type safety, Full stack React & Node' },
    { name: 'Go (Golang)', category: 'Languages', proficiency: 82, experience: '3 yrs', iconText: 'GO', popularFor: 'High concurrency CLI & Kubernetes operators' },

    // Frameworks
    { name: 'Django / Ninja', category: 'Frameworks', proficiency: 96, experience: '7 yrs', iconText: 'DJ', popularFor: 'Enterprise ORM & REST APIs' },
    { name: 'FastAPI', category: 'Frameworks', proficiency: 98, experience: '5 yrs', iconText: 'FA', popularFor: 'Sub-millisecond OpenAPI microservices' },
    { name: 'React 19 / Next.js', category: 'Frameworks', proficiency: 94, experience: '7 yrs', iconText: 'RT', popularFor: 'Server Components & streaming UI' },
    { name: 'Tailwind CSS v4', category: 'Frameworks', proficiency: 96, experience: '5 yrs', iconText: 'TW', popularFor: 'Utility-first fluid layouts' },

    // Databases
    { name: 'PostgreSQL / PostGIS', category: 'Databases', proficiency: 95, experience: '8 yrs', iconText: 'PG', popularFor: 'Partitioning, spatial indexing, CTEs' },
    { name: 'Redis', category: 'Databases', proficiency: 94, experience: '6 yrs', iconText: 'RD', popularFor: 'Pub/Sub queues, distributed locking' },
    { name: 'TimescaleDB', category: 'Databases', proficiency: 88, experience: '4 yrs', iconText: 'TS', popularFor: 'Time-series metrics & financial ledgers' },
    { name: 'Qdrant / Vector DBs', category: 'Databases', proficiency: 85, experience: '2 yrs', iconText: 'QD', popularFor: 'Semantic RAG embeddings search' },

    // Cloud
    { name: 'Google Cloud (GCP)', category: 'Cloud', proficiency: 92, experience: '6 yrs', iconText: 'GCP', popularFor: 'Cloud Run, Pub/Sub, Cloud SQL' },
    { name: 'AWS Infrastructure', category: 'Cloud', proficiency: 90, experience: '6 yrs', iconText: 'AWS', popularFor: 'ECS, S3, Aurora, Lambda, CloudFront' },

    // DevOps
    { name: 'Docker / Compose', category: 'DevOps', proficiency: 96, experience: '7 yrs', iconText: 'DK', popularFor: 'Containerization, multi-stage builds' },
    { name: 'Kubernetes (EKS/GKE)', category: 'DevOps', proficiency: 88, experience: '4 yrs', iconText: 'K8S', popularFor: 'Helm charts, autoscaling, ingress' },

    // Testing
    { name: 'Pytest / Playwright', category: 'Testing', proficiency: 92, experience: '6 yrs', iconText: 'PT', popularFor: 'E2E testing, async integration tests' },

    // Monitoring
    { name: 'Datadog / Prometheus', category: 'Monitoring', proficiency: 90, experience: '5 yrs', iconText: 'DD', popularFor: 'OpenTelemetry, p99 latency tracing' },

    // AI
    { name: 'Gemini AI API', category: 'AI', proficiency: 95, experience: '2 yrs', iconText: 'AI', popularFor: 'Structured JSON generation, RAG, Function calling' }
  ];

  const categories = ['All', 'Languages', 'Frameworks', 'Databases', 'Cloud', 'DevOps', 'Testing', 'Monitoring', 'AI'];

  const filteredTech = techWall.filter(t => activeCategory === 'All' || t.category === activeCategory);

  return (
    <section className="py-20 bg-white border-t border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>Interactive Tech Wall</span>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Technology Ecosystem
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tech Wall Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {filteredTech.map((tech, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-gray-50/80 border border-gray-200/80 hover:border-gray-400 hover:bg-white hover:shadow-md transition-all group cursor-default"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center font-mono text-xs font-bold shadow-2xs group-hover:scale-105 transition-transform">
                  {tech.iconText}
                </div>
                <span className="text-[10px] font-mono font-semibold text-gray-400">
                  {tech.experience}
                </span>
              </div>

              <div className="font-bold text-gray-900 text-sm">{tech.name}</div>
              <div className="text-[10px] font-mono text-gray-400 mb-2">{tech.category}</div>

              {/* Progress bar indicator */}
              <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden mb-2">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${tech.proficiency}%` }}
                />
              </div>

              <div className="text-[10px] text-gray-500 line-clamp-1">
                {tech.popularFor}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
