import { motion } from 'framer-motion';
import { Mail, Globe, Link as LinkIcon, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative border-t border-white/10">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <div className="section-kicker mx-auto mb-5 justify-center">
            <Send size={14} /> Contact
          </div>
          <h2 className="section-title mb-5">
            Let's build something <span className="text-factory-accent">great</span>.
          </h2>
          <p className="section-copy text-lg max-w-2xl mx-auto mb-12">
            새로운 프로젝트 제안이나 협업 문의를 환영합니다.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a href="mailto:youremail@hongik.ac.kr" className="pill-button primary-button">
              <Mail size={18} /> Email
            </a>
            <a href="https://github.com/사용자아이디" target="_blank" rel="noreferrer" className="pill-button secondary-button">
              <Globe size={18} /> GitHub
            </a>
            <a href="https://linkedin.com/in/사용자아이디" target="_blank" rel="noreferrer" className="pill-button secondary-button">
              <LinkIcon size={18} /> LinkedIn
            </a>
          </div>

          <div className="glass-card max-w-3xl mx-auto text-left rounded-[2rem] p-8 md:p-10">
            <div className="grid md:grid-cols-[1fr_0.9fr] gap-8 items-start">
              <div>
                <h3 className="text-xl md:text-2xl font-semibold mb-4">Quick note</h3>
                <p className="text-gray-300 leading-8">
                  프로젝트 목적과 기대하는 결과를 알려주시면, 필요한 역할과 진행 방향을 빠르게 정리해 보겠습니다.
                </p>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="your@email.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-factory-accent" />
                <textarea rows={4} placeholder="함께 만들고 싶은 내용을 적어주세요." className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-factory-accent resize-none"></textarea>
                <button className="w-full pill-button primary-button justify-center">
                  보내기 <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
