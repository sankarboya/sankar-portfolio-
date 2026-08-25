import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Application",
      description: "Developed a dynamic product listing page featuring 'Add to Cart' functionality. Managed cart state for real-time updates and total price calculations, focusing on a clean, intuitive, and mobile-first responsive interface.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["React JS", "JavaScript", "HTML", "CSS"],
      liveLink: "https://ecom-express-hbkc.onrender.com",
      githubLink: "https://github.com/sankarboya",
      color: "from-cyan-500 to-blue-500"
    },
    {
      title: "Weather App",
      description: "A real-time weather forecasting application that fetches data from a weather API. Features include location-based weather updates, 7-day forecasts, and a dynamic UI that changes based on weather conditions.",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["React", "API Integration", "Tailwind CSS"],
      liveLink: "https://weather-app-rp3z.onrender.com",
      githubLink: "https://github.com/sankarboya",
      color: "from-amber-500 to-orange-500"
    },
    {
      title: "Real-time Chat App",
      description: "A responsive chat application allowing users to communicate in real-time. Features include user authentication, private messaging, and chat rooms using WebSockets.",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Firebase", "WebSockets"],
      liveLink: "https://chat-47zu.onrender.com+",
      githubLink: "https://github.com/sankarboya",
      color: "from-violet-500 to-purple-500"
    },
    {
      title: "Food Order App",
      description: "A food delivery application interface with a modern layout. Includes a menu browsing system, cart management, and a mock checkout process with smooth animations.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Redux Toolkit", "CSS Modules"],
      liveLink: "https://food-delevery-jenq.onrender.com",
      githubLink: "https://github.com/sankarboya",
      color: "from-emerald-500 to-teal-500"
    }
  ];

  return (
    <section id="projects" className="py-24 w-full min-h-screen flex flex-col justify-center relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">Projects</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, type: "spring", delay: index * 0.15 }}
              className="glass-panel rounded-2xl overflow-hidden group flex flex-col relative"
            >
              {/* Glowing gradient background that shows on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <div className="relative h-56 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay Links */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-6 z-20 backdrop-blur-sm">
                  <a href={project.liveLink} className="p-4 bg-white/10 hover:bg-cyan-500 hover:text-white rounded-full text-white/80 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0" title="Live Preview">
                    <ExternalLink size={24} />
                  </a>
                  <a href={project.githubLink} className="p-4 bg-white/10 hover:bg-violet-500 hover:text-white rounded-full text-white/80 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75" title="View Source">
                    <FaGithub size={24} />
                  </a>
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col relative z-10">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">{project.title}</h3>
                <p className="text-gray-400 text-base mb-8 flex-1 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="text-xs font-semibold text-white/80 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
