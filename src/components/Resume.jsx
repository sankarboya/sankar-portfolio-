import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle2 } from 'lucide-react';

export default function Resume() {
  const highlights = [
    "Adaptability: Quick learner who thrives in evolving technical landscapes.",
    "Problem Solving: Analytical approach to debugging and architectural challenges.",
    "Collaboration: Strong communicator effective in both independent and team settings.",
    "Reliability: Dedicated professional with a focus on meeting project deadlines and quality standards."
  ];

  return (
    <section id="resume" className="py-24 w-full flex flex-col justify-center relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">Resume</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-violet-400 to-cyan-400 mx-auto rounded-full"></div>
        </motion.div>

        <div className="glass-panel rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden group">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>

          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, type: "spring" }}
            className="flex-1 relative z-10"
          >
            <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 rounded-xl border border-white/10">
                <FileText className="text-cyan-400" size={28} />
              </div>
              Professional Summary
            </h3>
            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              Detail-oriented Frontend Developer with a strong foundation in React.js and modern web technologies. Passionate about creating responsive, user-centric applications and eager to leverage problem-solving skills in a dynamic professional environment. Committed to continuous learning and contributing to organizational success through efficient, high-quality code.
            </p>
            
            <ul className="space-y-4 mb-8">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start gap-4 text-gray-300">
                  <div className="mt-1 bg-violet-500/20 rounded-full p-1 text-violet-400 border border-violet-500/30">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, type: "spring", delay: 0.2 }}
            className="flex flex-col items-center justify-center p-10 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 w-full md:w-auto relative z-10 shadow-2xl"
          >
            <div className="w-28 h-28 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 rounded-full flex items-center justify-center mb-6 text-cyan-400 border border-white/10 group-hover:scale-110 transition-transform duration-500">
              <FileText size={56} />
            </div>
            <h4 className="text-2xl font-bold text-white mb-2">My Full Resume</h4>
            <p className="text-gray-400 text-sm mb-8 text-center">Available in PDF format</p>
            <a href="/public/Boya Sankar Resume updated.pdf" download="Boya_Sankar_Resume.pdf" className="flex items-center gap-3 bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-full font-bold transition-all transform hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]">
              <Download size={20} />
              Download CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
