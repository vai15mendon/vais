import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Zap } from 'lucide-react';
import ScrollAnimations from './ScrollAnimations';

const About: React.FC = () => {
  const features = [
    {
      icon: Code,
      title: "Full Stack Development",
      description: "Expertise in both frontend and backend technologies with modern frameworks"
    },
    {
      icon: Database,
      title: "Data Science",
      description: "Strong foundation in data analysis, visualization, and machine learning"
    },
    {
      icon: Globe,
      title: "Web Technologies",
      description: "Proficient in React, Python, and modern web development practices"
    },
    {
      icon: Zap,
      title: "Problem Solving",
      description: "Analytical thinking with a passion for creating efficient solutions"
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollAnimations>
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold gradient-text mb-6">About Me</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                className="glass-effect glow-border p-8 rounded-2xl relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
                
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  I'm a motivated and detail-oriented fourth-year <span className="gradient-text font-semibold">Data Science student</span> with 
                  strong programming skills in Python and C. Currently pursuing my degree at 
                  <span className="text-purple-400 font-semibold"> Moodlakatte Institute of Technology</span>, 
                  I'm eager to launch my career as a software professional.
                </p>
                
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  My passion lies in creating innovative solutions through code, with expertise in 
                  <span className="gradient-text font-semibold"> analytical thinking, problem-solving, and modern web technologies</span>. 
                  I thrive in collaborative environments and am always ready to contribute my technical expertise 
                  to dynamic software development teams.
                </p>

                <motion.div
                  className="flex flex-wrap gap-3"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  {['Python', 'React', 'TypeScript', 'Data Science', 'MySQL', 'Problem Solving'].map((skill, index) => (
                    <motion.span
                      key={skill}
                      className="px-4 py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: "rgba(139, 92, 246, 0.2)"
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="glass-effect glow-border p-6 rounded-xl text-center group hover:bg-purple-500/5 transition-all duration-300 relative overflow-hidden"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 30px rgba(139, 92, 246, 0.3)"
                  }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    animate={{
                      backgroundPosition: ["0% 0%", "100% 100%"],
                    }}
                    transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                  />
                  
                  <motion.div
                    className="relative z-10"
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
                  >
                    <motion.div
                      className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{ 
                        rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity }
                      }}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:gradient-text transition-all duration-300">
                      {feature.title}
                    </h3>
                    
                    <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                      {feature.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Education Section */}
          <motion.div
            className="mt-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-3xl font-bold gradient-text text-center mb-12">Education</h3>
            
            <div className="max-w-4xl mx-auto space-y-6">
              <motion.div
                className="glass-effect glow-border p-8 rounded-2xl relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
                
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-2">B-TECH - Computer Science</h4>
                    <p className="text-purple-400 text-lg font-medium mb-2">Moodlakatte Institute of Technology</p>
                    <p className="text-gray-400">Fourth Year Student</p>
                  </div>
                  
                  <motion.div
                    className="mt-4 md:mt-0"
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">CS</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </ScrollAnimations>
      </div>

      {/* Floating background elements */}
      {[...Array(5)].map((_, index) => (
        <motion.div
          key={index}
          className="absolute w-3 h-3 bg-purple-400/30 rounded-full"
          style={{
            left: `${10 + index * 20}%`,
            top: `${30 + (index % 2) * 40}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [0.8, 1.3, 0.8],
          }}
          transition={{
            duration: 5 + index,
            repeat: Infinity,
            delay: index * 0.8,
          }}
        />
      ))}
    </section>
  );
};

export default About;