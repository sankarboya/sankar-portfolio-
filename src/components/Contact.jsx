import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Contact() {
  return (
    <section id="contact" className="py-24 w-full min-h-screen flex flex-col justify-center relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Touch</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-fuchsia-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg">
            Currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, type: "spring" }}
            className="flex-1 space-y-8 glass-panel p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>
            
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-cyan-400 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform duration-300 border border-cyan-500/30">
                <Mail size={28} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium mb-1">Email</h4>
                <a href="mailto:boyasankar42@gmail.com" className="text-white text-lg font-medium hover:text-cyan-400 transition-colors">boyasankar42@gmail.com</a>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-gradient-to-br from-fuchsia-500/20 to-pink-500/20 text-fuchsia-400 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform duration-300 border border-fuchsia-500/30">
                <Phone size={28} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium mb-1">Phone</h4>
                <a href="tel:+916309583040" className="text-white text-lg font-medium hover:text-fuchsia-400 transition-colors">+91 6309583040</a>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-gradient-to-br from-violet-500/20 to-purple-500/20 text-violet-400 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform duration-300 border border-violet-500/30">
                <MapPin size={28} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium mb-1">Location</h4>
                <span className="text-white text-lg font-medium">Hyderabad, India</span>
              </div>
            </div>

            <div className="pt-8 flex gap-4 border-t border-white/10">
              <a href="https://github.com/sankarboya" className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center rounded-full text-white hover:bg-white/20 hover:text-cyan-400 hover:scale-110 transition-all duration-300">
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/boya-sankar-1b3900255?utm_source=share_via&utm_content=profile&utm_medium=member_android" className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center rounded-full text-white hover:bg-white/20 hover:text-cyan-400 hover:scale-110 transition-all duration-300">
                <FaLinkedin size={20} />
              </a>
              <a href="https://www.instagram.com/itz_sankar_26_19?igsh=MTliZnowdGVuc2p4" className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center rounded-full text-white hover:bg-white/20 hover:text-cyan-400 hover:scale-110 transition-all duration-300">
                <FaInstagram size={20} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, type: "spring", delay: 0.2 }}
            className="flex-[1.5] glass-panel p-8 md:p-10 rounded-3xl"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Your Name</label>
                  <input type="text" id="name" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-gray-600" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Your Email</label>
                  <input type="email" id="email" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-gray-600" placeholder="john@example.com" />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                <input type="text" id="subject" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 transition-all placeholder:text-gray-600" placeholder="Project Inquiry" />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea id="message" rows="5" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all resize-none placeholder:text-gray-600" placeholder="Hello, I'd like to talk about..."></textarea>
              </div>
              
              <button type="button" className="w-full bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 hover:from-cyan-400 hover:via-violet-400 hover:to-fuchsia-400 text-white font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transform hover:-translate-y-1">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
