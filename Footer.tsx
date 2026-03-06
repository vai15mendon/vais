import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com",
      label: "GitHub",
      color: "hover:text-purple-400"
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/vaishnavi-mendon-j",
      label: "LinkedIn",
      color: "hover:text-blue-400"
    },
    {
      icon: Mail,
      href: "mailto:vaishnavimendonj5@gmail.com",
      label: "Email",
      color: "hover:text-pink-400"
    }
  ];

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="relative py-16 border-t border-gray-800/50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Main footer content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand section */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="flex items-center space-x-3"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <span className="text-white font-bold text-lg">VMJ</span>
              </motion.div>
              <div>
                <h3 className="text-xl font-bold gradient-text">Vaishnavi Mendon J</h3>
                <p className="text-gray-400 text-sm">Full Stack Developer</p>
              </div>
            </motion.div>
            
            <p className="text-gray-400 leading-relaxed">
              Passionate about creating innovative digital solutions with modern technologies. 
              Always ready to take on new challenges and collaborate on exciting projects.
            </p>
            
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 glass-effect glow-border rounded-full text-gray-400 ${social.color} transition-all duration-300 group`}
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    y: { duration: 3, repeat: Infinity, delay: index * 0.3 },
                  }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-white">Quick Links</h3>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="block text-gray-400 hover:text-purple-400 transition-colors duration-300 hover:translate-x-2 transform"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ x: 8 }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-white">Get In Touch</h3>
            <div className="space-y-3">
              <motion.a
                href="mailto:vaishnavimendonj5@gmail.com"
                className="block text-gray-400 hover:text-purple-400 transition-colors duration-300"
                whileHover={{ x: 8 }}
              >
                vaishnavimendonj5@gmail.com
              </motion.a>
              <motion.a
                href="tel:+917514572588"
                className="block text-gray-400 hover:text-purple-400 transition-colors duration-300"
                whileHover={{ x: 8 }}
              >
                +91 75145 7258
              </motion.a>
              <motion.p
                className="text-gray-400"
                whileHover={{ x: 8 }}
              >
                Karnataka, India
              </motion.p>
            </div>
            
            <motion.div
              className="glass-effect glow-border p-4 rounded-lg"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-gray-300 text-sm">
                💡 <span className="gradient-text font-semibold">Currently seeking</span> exciting opportunities 
                in full-stack development and data science!
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          className="w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        />

        {/* Bottom section */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="flex items-center space-x-2 text-gray-400">
            <span>© {currentYear} Vaishnavi Mendon J. Made with</span>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-pink-500 fill-current" />
            </motion.div>
            <span>and lots of ☕</span>
          </div>
          
          <motion.button
            onClick={scrollToTop}
            className="flex items-center space-x-2 px-4 py-2 glass-effect glow-border rounded-full text-purple-400 hover:text-white transition-all duration-300 group"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
            <span>Back to Top</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Floating footer elements */}
      {[...Array(3)].map((_, index) => (
        <motion.div
          key={index}
          className="absolute w-2 h-2 bg-purple-400/30 rounded-full"
          style={{
            left: `${20 + index * 30}%`,
            top: `${20 + (index % 2) * 20}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 4 + index,
            repeat: Infinity,
            delay: index * 0.5,
          }}
        />
      ))}

      {/* Background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent pointer-events-none"
        animate={{
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
    </footer>
  );
};

export default Footer;