import { motion } from 'framer-motion';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Research from './components/Research';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-factory-bg text-factory-light min-h-screen font-sans selection:bg-factory-accent selection:text-white">
      <nav className="fixed w-full z-50 py-4">
        <div className="max-w-6xl mx-auto px-6">
          <div className="glass-card rounded-full px-5 py-3 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-lg md:text-xl font-bold tracking-tight"
          >
            정은진<span className="text-factory-accent">.</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center gap-6 text-sm text-gray-300"
          >
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#research" className="hover:text-white transition-colors">Research</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            <a href="/이력서_정은진.pdf" download="이력서_정은진.pdf" className="pill-button secondary-button">
              이력서 📥
            </a>
          </motion.div>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <Projects />
        <Research />
        <Contact />
      </main>

      <footer className="py-10 border-t border-white/10 text-center text-sm text-gray-400">
        <p>© {new Date().getFullYear()} 정은진 Portfolio. Crafted with care.</p>
      </footer>
    </div>
  );
}

export default App;
