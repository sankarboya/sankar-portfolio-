import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

export default function Education() {
  const educationData = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "KL University ",
      location: "Vijayawada, Andhra Pradesh",
      period: "2025 - 2027",
      description: "Focusing on advanced computing, software development, and modern web technologies.",
      color: "from-blue-400 to-indigo-500"
    },
    {
      degree: "B.Com (Computers)",
      institution: "Sri Ramakrishna Degree College, Nandyala",
      location: "Andhra Pradesh",
      period: "2020 - 2024",
      description: "GPA: 5.98",
      color: "from-cyan-400 to-blue-500"
    },
    {
      degree: "Intermediate",
      institution: "Sri Satya Sai Junior College Name",
      location: "Ananthapuram, Andhra Pradesh",
      period: "2018 - 2020",
      description: "Completed higher secondary education with a focus on core subjects.",
      color: "from-violet-400 to-purple-500"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Z P High School Name",
      location: "Perusomula, Andhra Pradesh",
      period: "2017 - 2018",
      description: "Completed secondary education.",
      color: "from-emerald-400 to-teal-500"
    },
    {
      degree: "MS Office Certified",
      institution: "State Board of Technical Education & Training",
      location: "Andhra Pradesh",
      period: "2024",
      description: "Certification in MS Office Suite.",
      color: "from-fuchsia-400 to-pink-500"
    }
  ];

  return (
    <section id="education" className="py-24 w-full min-h-screen flex flex-col justify-center relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-500">Education</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-violet-400 to-fuchsia-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, type: "spring" }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline Icon */}
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#050505] bg-gradient-to-br ${edu.color} text-white shadow-[0_0_15px_rgba(255,255,255,0.2)] absolute left-0 md:left-1/2 -translate-x-1/2 z-10`}>
                <GraduationCap size={16} />
              </div>
              
              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-6 sm:p-8 rounded-2xl hover:-translate-y-1 transition-transform duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                  <h3 className={`text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${edu.color}`}>{edu.degree}</h3>
                  <div className="flex items-center gap-2 text-white/60 text-sm font-medium bg-white/5 px-3 py-1 rounded-full w-fit">
                    <Calendar size={14} />
                    <span>{edu.period}</span>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-gray-200 font-medium mb-1 text-lg">
                    <span>{edu.institution}</span>
                  </div>
                  <div className="flex items-center gap-1 text-white/50 text-sm">
                    <MapPin size={14} />
                    <span>{edu.location}</span>
                  </div>
                </div>
                
                <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
