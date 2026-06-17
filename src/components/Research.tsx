import { motion } from 'framer-motion';
import { BookOpen, Link as LinkIcon } from 'lucide-react';

export default function Research() {
  return (
    <section id="research" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 max-w-3xl"
        >
          <div className="section-kicker mb-4">
            <BookOpen size={14} /> Research
          </div>
          <h2 className="section-title mb-4">
            Research Highlights
          </h2>
          <p className="section-copy text-lg">
            학술 연구 성과 및 작성 중인 논문
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
          <motion.div
            whileHover={{ y: -4 }}
            className="glass-card p-8 md:p-10 rounded-[2rem] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-5 rounded-full bg-blue-500/10 text-blue-300 text-xs font-semibold uppercase tracking-[0.22em] border border-blue-500/20">
                Current Paper
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold mb-4 leading-tight">
                Semantic Cohesion Evaluation using Single-Metric Rubric in LLM
              </h3>
              <p className="text-gray-300 leading-8 mb-8">
                소프트웨어 응집도 계층(7-level hierarchy)을 활용해 LLM-as-a-Judge를 구현하고,
                코드 문맥의 의미적 흐름을 정량적으로 평가하는 방법을 제안합니다.
              </p>
              <a href="#" className="pill-button secondary-button">
                <LinkIcon size={16} /> Abstract / PDF
              </a>
            </div>
          </motion.div>

          <div className="grid gap-6">
            <div className="glass-card rounded-[2rem] p-7">
              <p className="text-xs uppercase tracking-[0.24em] text-gray-400 mb-3">Key Idea</p>
              <p className="text-3xl font-semibold text-white mb-3">7-Level</p>
              <p className="text-gray-300 leading-7">
                응집도 계층 구조를 통해 문맥과 의미의 연결성을 시각적으로 설명합니다.
              </p>
            </div>
            <div className="glass-card rounded-[2rem] p-7">
              <p className="text-xs uppercase tracking-[0.24em] text-gray-400 mb-3">Research Focus</p>
              <p className="text-gray-300 leading-7">
                LLM 평가, 코드 의미 분석, 실험 설계, 결과 해석을 중심으로 작업합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
