import { Canvas } from '@react-three/fiber';
import { OrbitControls, TorusKnot, MeshDistortMaterial, Float } from '@react-three/drei';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-80">
        <Canvas>
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 10, 5]} intensity={2} color="#8b5cf6" />
          <directionalLight position={[-10, -10, -5]} intensity={2} color="#22d3ee" />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} />
          <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <TorusKnot args={[1, 0.3, 128, 32]} scale={1.2}>
              <MeshDistortMaterial
                color="#a855f7"
                emissive="#4c1d95"
                emissiveIntensity={0.5}
                attach="material"
                distort={0.4}
                speed={2.5}
                roughness={0.1}
                metalness={0.8}
              />
            </TorusKnot>
          </Float>
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: "spring" }}
          className="glass-panel p-10 md:p-16 rounded-3xl inline-block w-full"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-10">
            {/* Profile Picture */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
              className="relative w-48 h-48 md:w-64 md:h-64 shrink-0"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-fuchsia-500 rounded-full animate-spin-slow opacity-70 blur-md"></div>
              <div className="absolute inset-1 bg-[#050505] rounded-full z-10 overflow-hidden border-2 border-white/10">
                {/* User needs to replace '/profile.jpg' with their actual image path */}
                <img 
                  src="/public/profile.jpeg" 
                  alt="Boya Sankar" 
                  onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Boya+Sankar&background=random&size=256' }}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.8, type: "spring" }}
              className="text-center md:text-left flex-1"
            >
              <h2 className="text-xl md:text-2xl text-cyan-400 font-medium mb-4 tracking-wider uppercase">
                Frontend Developer
              </h2>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6">
                Hi, I'm <span className="text-gradient">Sankar</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
                I craft beautiful, interactive, and high-performance web experiences using modern technologies.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-6">
                <a
                  href="#projects"
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold hover:shadow-[0_0_20px_rgba(167,139,250,0.6)] hover:scale-105 transition-all duration-300 text-center"
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  className="px-8 py-4 rounded-full bg-white/5 border border-white/20 text-white font-bold hover:bg-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-105 transition-all duration-300 backdrop-blur-sm text-center"
                >
                  Contact Me
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-[30px] h-[50px] rounded-full border-2 border-current flex justify-center p-2">
          <motion.div 
            className="w-1.5 h-1.5 bg-current rounded-full"
            animate={{ y: [0, 15, 0], opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </div>
      </motion.div>
    </section>
  );
}
