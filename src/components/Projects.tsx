import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Code, Cpu, type LucideIcon } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  
  const projects: Array<{
    id: number;
    title: string;
    desc: string;
    tags: string[];
    theme: string;
    link: string;
    color: string;
    icon: LucideIcon;
  }> = [
    {
      id: 1,
      title: 'Refactory',
      desc: '코드 구조 시각화 및 AI 기반 리팩토링 제안 플랫폼',
      tags: ['React', 'Spring Boot', 'MySQL', 'LLM Integration'],
      theme: 'Factory (공장) 🏭',
      link: '#',
      color: 'from-orange-500/20 to-amber-600/20',
      icon: Box
    },
    // Add more projects below as needed
    {
      id: 2,
      title: 'Semantic Analyzer',
      desc: '자연어 처리 기반 텍스트 분석 자동화 스크립트',
      tags: ['Python', 'NLP', 'AI'],
      theme: 'Minimal ⚙️',
      link: '#',
      color: 'from-blue-500/20 to-cyan-600/20',
      icon: Cpu
    },
    {
      id: 3,
      title: 'IEUM',
      desc: '생체전류 기반 사상체질 분석',
      tags: ['AI', 'Healthcare', 'Data'],
      theme: 'Health Tech 🫀',
      link: '#',
      color: 'from-emerald-500/20 to-teal-600/20',
      icon: Code
    },
    {
      id: 4,
      title: 'CAREYE',
      desc: '노인 낙상 감지 시스템',
      tags: ['IoT', 'Safety', 'AI'],
      theme: 'Care System 👁️',
      link: '#',
      color: 'from-rose-500/20 to-pink-600/20',
      icon: Box
    }
  ];

  const filtered = filter === 'All' ? projects : projects.filter(p => p.tags.includes(filter));
  const allTags = ['All', ...Array.from(new Set(projects.flatMap(p => p.tags)))];

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.14),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(99,102,241,0.18),transparent_28%)]"></div>
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px]"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="max-w-5xl"
        >
          <div className="section-kicker mb-4">
            <Code size={14} /> Projects
          </div>
          <h2 className="section-title mb-4">
            Project Showcase
          </h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {allTags.map(tag => (
              <button 
                key={tag}
                onClick={() => setFilter(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${filter === tag ? 'bg-factory-accent text-black border-transparent shadow-lg shadow-factory-accent/25' : 'bg-white/5 text-gray-200 border-white/10 hover:bg-white/10'}`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <AnimatePresence>
              {filtered.map(project => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`relative p-6 rounded-[1.75rem] bg-gradient-to-br ${project.color} border border-white/10 backdrop-blur-sm overflow-hidden group glass-card`}
                >
                  <div className="absolute -right-8 -top-8 text-white/5 transform group-hover:scale-110 transition-transform duration-500">
                  <project.icon size={140} />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-[11px] uppercase tracking-[0.24em] text-factory-accent font-semibold">{project.theme}</span>
                      <span className="text-xs text-gray-300">0{project.id}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-gray-300 mb-4 leading-6">{project.desc}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tags.map(t => (
                        <span key={t} className="px-3 py-1 text-xs rounded-full bg-black/30 border border-white/10 text-gray-200">{t}</span>
                      ))}
                    </div>
                    
                    <a href={project.link} className="pill-button secondary-button">
                      자세히 보기
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
