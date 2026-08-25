import { motion } from 'framer-motion';

export default function Skills() {
  const skillCategories = [
    {
      title: "Core Frontend",
      color: "from-cyan-400 to-blue-500",
      skills: [
        { name: "HTML5 & CSS3", level: 95 },
        { name: "JavaScript (ES6+)", level: 85 },
        { name: "JSX", level: 90 }
      ]
    },
    {
      title: "React Ecosystem",
      color: "from-fuchsia-400 to-pink-500",
      skills: [
        { name: "React.js & Hooks", level: 90 },
        { name: "Context API", level: 85 },
        { name: "React Router", level: 90 }
      ]
    },
    {
      title: "State & Logic",
      color: "from-violet-400 to-purple-500",
      skills: [
        { name: "State Management", level: 85 },
        { name: "Event Handling", level: 90 },
        { name: "Conditional Rendering", level: 95 }
      ]
    },
    {
      title: "Data & APIs",
      color: "from-emerald-400 to-teal-500",
      skills: [
        { name: "REST APIs", level: 90 },
        { name: "Axios & Fetch", level: 95 },
        { name: "Async/Await", level: 90 }
      ]
    },
    {
      title: "Styling",
      color: "from-amber-400 to-orange-500",
      skills: [
        { name: "Tailwind CSS", level: 90 },
        { name: "Responsive Design", level: 95 },
        { name: "SCSS (Basic)", level: 75 }
      ]
    },
    {
      title: "Tools",
      color: "from-rose-400 to-red-500",
      skills: [
        { name: "Git & GitHub", level: 85 },
        { name: "VS Code", level: 95 },
        { name: "MS Office", level: 95 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 w-full min-h-screen flex flex-col justify-center relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-pink-500">Skills</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-fuchsia-400 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, type: "spring", delay: index * 0.15 }}
              className="glass-panel rounded-3xl p-8 relative overflow-hidden group"
            >
              {/* Subtle background glow */}
              <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${category.color} rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>

              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 relative z-10">
                <span className={`w-3 h-8 bg-gradient-to-b ${category.color} rounded-full inline-block shadow-[0_0_10px_rgba(255,255,255,0.3)]`}></span>
                {category.title}
              </h3>
              
              <div className="space-y-6 relative z-10">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-200 font-medium">{skill.name}</span>
                      <span className="text-gray-400 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-2.5 backdrop-blur-sm border border-white/10 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (skillIndex * 0.1), type: "spring" }}
                        className={`h-2.5 rounded-full bg-gradient-to-r ${category.color} shadow-[0_0_10px_rgba(255,255,255,0.5)] relative`}
                      >
                        <div className="absolute top-0 right-0 bottom-0 left-0 bg-white/20 animate-pulse"></div>
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
