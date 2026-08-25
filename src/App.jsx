import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-violet-600/20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-fuchsia-600/20 blur-[100px] animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Education />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
        
        <footer className="glass-panel mt-20 py-8 text-center text-gray-400 border-t border-white/5">
          <p>© {new Date().getFullYear()} Sankar. All rights reserved.</p>
          <p className="text-sm mt-2 flex items-center justify-center gap-2">
            Built with <span className="text-cyan-400">React</span>, <span className="text-violet-400">Three.js</span> & <span className="text-fuchsia-400">Tailwind</span>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
