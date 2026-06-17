import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Brain, Code2 } from 'lucide-react';

export default function About() {
  const [selectedCert, setSelectedCert] = useState<{ id: number; name: string; img: string } | null>(null);

  const certs = [
    { id: 1, name: 'Bio Award', img: '/assets/award_bio.png' },
    { id: 2, name: 'ICT Award', img: '/assets/award_ict.png' },
    { id: 3, name: 'KSII Award', img: '/assets/award_ksii.png' },
    { id: 4, name: 'ICT Certificate', img: '/assets/certi_ict.png' }
  ];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCert(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 max-w-3xl"
        >
          <div className="section-kicker mb-4">
            <Brain size={14} /> About
          </div>
          <h2 className="section-title mb-5">
            About Me & Expertise
          </h2>
          <p className="section-copy text-lg max-w-2xl">
            학부 연구생으로 공부하며 소프트웨어 가시화, 강화학습, AI 등을 탐구합니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="glass-card p-7 rounded-3xl group hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 rounded-2xl bg-factory-accent/15 text-factory-accent flex items-center justify-center mb-5">
              <Code2 size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-3">Clean Engineering</h3>
            <p className="text-gray-300 leading-7">
              React 생태계와 서버 연동 구조를 깔끔하게 정리해, 보기 좋은 화면을 넘어 오래 유지되는 코드를 만듭니다.
            </p>
          </div>
          <div className="glass-card p-7 rounded-3xl group hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 rounded-2xl bg-sky-400/15 text-sky-300 flex items-center justify-center mb-5">
              <Brain size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-3">AI & Research</h3>
            <p className="text-gray-300 leading-7">
              AI 기반 문제 해결과 연구 경험을 실제 서비스 감각으로 연결해, 실용적인 결과를 만드는 데 집중합니다.
            </p>
          </div>
          <div className="glass-card p-7 rounded-3xl group hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 rounded-2xl bg-violet-400/15 text-violet-300 flex items-center justify-center mb-5">
              <Award size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-3">Focused Growth</h3>
            <p className="text-gray-300 leading-7">
              UI/UX, 데이터 표현, 협업 흐름까지 넓게 보며, 한 단계 더 나은 포트폴리오와 제품을 지향합니다.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold">Certificates & Awards</h3>
              <p className="text-sm text-gray-400 mt-2">신뢰도를 보여주는 이력과 성과를 간단히 정리했습니다.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certs.map(cert => (
              <motion.button 
                key={cert.id}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden glass-card text-left"
              >
                <img src={cert.img} alt={cert.name} className="object-cover w-full h-full opacity-80 group-hover:opacity-100 transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4">
                  <p className="font-medium text-sm">{cert.name}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.name}
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-5xl w-full glass-card rounded-[2rem] p-4 md:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-black/50 px-3 py-1 text-sm text-white hover:bg-black/70"
            >
              Close
            </button>
            <img
              src={selectedCert.img}
              alt={selectedCert.name}
              className="w-full max-h-[80vh] object-contain rounded-[1.5rem]"
            />
            <p className="mt-4 text-center text-sm text-gray-300">{selectedCert.name}</p>
          </div>
        </div>
      )}
    </section>
  );
}
