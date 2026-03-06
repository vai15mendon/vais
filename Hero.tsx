import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import AnimatedAvatar from './AnimatedAvatar';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <motion.div
        className="text-center z-10 max-w-4xl mx-auto px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <AnimatedAvatar />
        </motion.div>

        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-6 gradient-text"
          variants={itemVariants}
        >
          Vaishnavi Mendon J
        </motion.h1>

        <motion.div
          className="text-2xl md:text-3xl text-purple-300 mb-8 font-light"
          variants={itemVariants}
        >
          <motion.span
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400 bg-clip-text text-transparent bg-300%"
          >
            Full Stack Developer
          </motion.span>
        </motion.div>

        <motion.p
          className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          Passionate about creating innovative digital solutions with cutting-edge technologies. 
          Specializing in Python, React, and modern web development with a focus on user experience 
          and scalable architecture.
        </motion.p>

        <motion.div
          className="flex justify-center space-x-6 mb-16"
          variants={itemVariants}
        >
          {[
            { icon: Github, href: "https://github.com", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com/in/vaishnavi-mendon-j", label: "LinkedIn" },
            { icon: Mail, href: "mailto:vaishnavimendonj5@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }, index) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-4 glass-effect glow-border rounded-full hover:scale-110 transition-all duration-300"
              whileHover={{ 
                scale: 1.1,
                boxShadow: "0 0 30px rgba(139, 92, 246, 0.6)"
              }}
              whileTap={{ scale: 0.95 }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                y: { duration: 3, repeat: Infinity, delay: index * 0.2 },
              }}
            >
              <Icon className="w-6 h-6 text-purple-400 group-hover:text-pink-400 transition-colors duration-300" />
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          className="flex justify-center space-x-4"
          variants={itemVariants}
        >
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 glow-border"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 40px rgba(139, 92, 246, 0.8)"
            }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                "0 0 20px rgba(139, 92, 246, 0.4)",
                "0 0 40px rgba(236, 72, 153, 0.6)",
                "0 0 20px rgba(139, 92, 246, 0.4)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View My Work
          </motion.button>
          
          <motion.button
            className="px-8 py-4 border-2 border-purple-500 rounded-full text-purple-400 font-semibold hover:bg-purple-500/10 transition-all duration-300"
            whileHover={{ 
              scale: 1.05,
              borderColor: "#EC4899",
              color: "#F472B6"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get In Touch
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-8 h-8 text-purple-400" />
      </motion.div>

      {/* Floating elements */}
      {[...Array(6)].map((_, index) => (
        <motion.div
          key={index}
          className="absolute w-2 h-2 bg-purple-400/60 rounded-full"
          style={{
            left: `${10 + index * 15}%`,
            top: `${20 + (index % 3) * 20}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.5, 0.8],
          }}
          transition={{
            duration: 4 + index,
            repeat: Infinity,
            delay: index * 0.5,
          }}
        />
      ))}
    </section>
  );
};

export default Hero;