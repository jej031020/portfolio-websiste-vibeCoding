import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles } from 'lucide-react';

export default function Hero() {
  const message = '방문해 주셔서 감사합니다.\n행복한 하루 되세요😊';
  const [typedMessage, setTypedMessage] = useState('');

  useEffect(() => {
    let timeoutId: number;

    const startTyping = () => {
      let index = 0;

      const step = () => {
        if (index < message.length) {
          index += 1;
          setTypedMessage(message.slice(0, index));
          timeoutId = window.setTimeout(step, 90);
          return;
        }

        timeoutId = window.setTimeout(() => {
          setTypedMessage('');
          timeoutId = window.setTimeout(startTyping, 300);
        }, 1200);
      };

      step();
    };

    startTyping();

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 z-0 low-poly-bg opacity-70"></div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,0.18),transparent_18%),radial-gradient(circle_at_80%_25%,rgba(99,102,241,0.18),transparent_20%),radial-gradient(circle_at_50%_80%,rgba(14,165,233,0.12),transparent_22%)]"></div>
      <div className="absolute inset-0 z-0 opacity-25 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:56px_56px]"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-kicker mb-6">
           <Sparkles size={14} /> 정은진 Portfolio
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.02] mb-6">
           안녕하세요,
           <br />
           <span className="text-factory-accent">정은진</span>입니다.
          </h1>
          <p className="text-xl md:text-2xl text-gray-100/90 max-w-4xl leading-relaxed mb-6 md:whitespace-nowrap">
           사용자 경험과 기술 완성도를 함께 설계하는
           <span className="text-factory-accent font-semibold"> 풀스택 개발자</span>
          </p>
          <p className="text-base md:text-lg text-gray-300 mb-10 max-w-xl leading-8">
           웹 서비스부터 AI 활용까지 전체적으로 아우르는 설계를 지향합니다.<br />
           보기 좋은 것보다 오래 쓰고 싶은 화면을 만드는 것을 목표로 합니다.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
           <a href="#projects" className="pill-button primary-button">
             프로젝트 보기 <ArrowRight size={18} />
           </a>
           <a
             href="/resume.pdf"
             download="resume.pdf"
             className="pill-button secondary-button"
           >
             이력서 다운로드 <Download size={18} />
           </a>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 max-w-2xl">
           {[
             { label: 'Focus', value: 'Full-stack' },
             { label: 'Interest', value: 'AI / UX' },
             { label: 'Style', value: 'Clean & Practical' }
           ].map((item) => (
             <div key={item.label} className="glass-card rounded-2xl p-4">
               <p className="text-[11px] uppercase tracking-[0.24em] text-gray-400 mb-2">{item.label}</p>
               <p className="text-sm font-semibold text-white">{item.value}</p>
             </div>
           ))}
          </div>
        </motion.div>
        
        <motion.div
         initial={{ opacity: 0, scale: 0.9 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ duration: 1, delay: 0.2 }}
         className="relative"
        >
         <div className="glass-card rounded-[2rem] p-6 md:p-8 relative overflow-hidden">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.18),transparent_26%)]"></div>
           <div className="relative">
             <div className="flex items-start justify-between mb-10">
               <div>
                 <p className="text-xs uppercase tracking-[0.28em] text-gray-400 mb-3">Portfolio Snapshot</p>
                 <h2 className="text-2xl font-semibold text-white">정은진</h2>
                 <p className="text-sm text-gray-300 mt-2">사용자 중심 경험을 만드는 개발자</p>
               </div>
               <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-factory-accent font-bold">
                 JEJ
               </div>
             </div>

             <div className="relative aspect-[4/5] rounded-[1.75rem] bg-gradient-to-br from-white/10 via-white/5 to-transparent border border-white/10 p-6 overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_45%)]"></div>
               <div className="absolute top-8 right-8 w-28 h-28 rounded-full bg-factory-accent/20 blur-3xl"></div>
               <div className="absolute bottom-10 left-8 w-24 h-24 rounded-full bg-sky-400/20 blur-3xl"></div>

               <div className="relative h-full flex flex-col justify-between">
                 <div className="flex flex-wrap gap-3">
                   {['Frontend', 'AI 활용', 'UX 감각'].map((tag) => (
                     <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-black/30 border border-white/10 text-gray-200">
                       {tag}
                     </span>
                   ))}
                 </div>

                 <div className="space-y-4">
                   <div className="glassmorphism rounded-[1.75rem] border border-white/10 bg-white/5 p-4">
                     <div className="flex items-center justify-between mb-3">
                       <p className="text-[11px] uppercase tracking-[0.28em] text-gray-400">Memo</p>
                     </div>
                     <div className="min-h-40 rounded-[1.25rem] border border-dashed border-white/10 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_2.1rem] px-5 py-8 text-lg font-medium text-white flex items-center justify-center text-center">
                       <span className="whitespace-pre-line">
                         {typedMessage}
                         <span className="ml-1 inline-block h-[1em] w-[1px] align-middle bg-factory-accent animate-pulse" />
                       </span>
                     </div>
                   </div>
                   <div className="glassmorphism rounded-2xl p-4">
                     <p className="text-xs uppercase tracking-[0.22em] text-gray-400 mb-1">Working style</p>
                     <p className="text-sm text-gray-200 leading-6">
                       사용자 경험을 우선으로 생각합니다.
                     </p>
                   </div>
                   <div className="grid grid-cols-2 gap-3">
                     <div className="glassmorphism rounded-2xl p-4">
                       <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-2">Stack</p>
                       <p className="font-semibold text-white">Full Stack</p>
                     </div>
                     <div className="glassmorphism rounded-2xl p-4">
                       <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-2">Goal</p>
                       <p className="font-semibold text-white">풀스택 개발자</p>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
