import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Globe, Wrench } from 'lucide-react';
import ScrollAnimations from './ScrollAnimations';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Frontend",
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "React", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "JavaScript", level: 90 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 88 }
      ]
    },
    {
      icon: Database,
      title: "Backend & Data",
      color: "from-pink-500 to-purple-600",
      skills: [
        { name: "Python", level: 92 },
        { name: "MySQL", level: 85 },
        { name: "Data Analysis", level: 88 },
        { name: "C Programming", level: 80 },
        { name: "Data Structures", level: 85 }
      ]
    },
    {
      icon: Globe,
      title: "Web Technologies",
      color: "from-purple-600 to-pink-400",
      skills: [
        { name: "Node.js", level: 75 },
        { name: "REST APIs", level: 80 },
        { name: "Git/GitHub", level: 90 },
        { name: "Responsive Design", level: 92 },
        { name: "Web Performance", level: 78 }
      ]
    },
    {
      icon: Wrench,
      title: "Tools & Others",
      color: "from-pink-400 to-purple-500",
      skills: [
        { name: "Problem Solving", level: 95 },
        { name: "Team Collaboration", level: 90 },
        { name: "Communication", level: 88 },
        { name: "Learning Agility", level: 95 },
        { name: "Project Management", level: 82 }
      ]
    }
  ];

  const certificates = [
    { name: "Coursera Data Science", issuer: "Coursera", year: "2023" },
    { name: "Infosys Spring Board", issuer: "Infosys", year: "2023" },
    { name: "Programming Fundamentals using Python Part 1 & 2", issuer: "Online Platform", year: "2022" }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollAnimations>
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold gradient-text mb-6">Skills & Expertise</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
            <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto">
              A comprehensive overview of my technical skills and professional competencies
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8 mb-20">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                className="glass-effect glow-border p-6 rounded-2xl relative overflow-hidden group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 0 40px rgba(139, 92, 246, 0.3)"
                }}
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
                />
                
                <div className="relative z-10">
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${category.color} rounded-full flex items-center justify-center`}
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ 
                      rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                      scale: { duration: 3, repeat: Infinity }
                    }}
                  >
                    <category.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-white mb-6 text-center group-hover:gradient-text transition-all duration-300">
                    {category.title}
                  </h3>
                  
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        className="relative"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-300 font-medium">{skill.name}</span>
                          <span className="text-purple-400 text-sm font-semibold">{skill.level}%</span>
                        </div>
                        
                        <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                          <motion.div
                            className={`h-full bg-gradient-to-r ${category.color} rounded-full relative`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.5 }}
                          >
                            <motion.div
                              className="absolute inset-0 bg-white/20 rounded-full"
                              animate={{
                                x: ["-100%", "100%"],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                repeatType: "loop",
                                delay: categoryIndex * 0.5 + skillIndex * 0.2,
                              }}
                            />
                          </motion.div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certificates Section */}
          <motion.div
            className="mt-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-3xl font-bold gradient-text text-center mb-12">Certifications</h3>
            
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {certificates.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  className="glass-effect glow-border p-6 rounded-xl text-center group hover:bg-purple-500/5 transition-all duration-300 relative overflow-hidden"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 30px rgba(139, 92, 246, 0.4)"
                  }}
                >
                  <motion.div
                    className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                  />
                  
                  <motion.div
                    className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: index }}
                  >
                    <span className="text-white font-bold text-lg">🏆</span>
                  </motion.div>
                  
                  <h4 className="text-lg font-semibold text-white mb-2 group-hover:gradient-text transition-all duration-300">
                    {cert.name}
                  </h4>
                  
                  <p className="text-purple-400 font-medium mb-1">{cert.issuer}</p>
                  <p className="text-gray-400 text-sm">{cert.year}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </ScrollAnimations>
      </div>

      {/* Floating skill icons */}
      {[...Array(8)].map((_, index) => (
        <motion.div
          key={index}
          className="absolute w-4 h-4 bg-purple-400/20 rounded-full"
          style={{
            left: `${5 + index * 12}%`,
            top: `${20 + (index % 3) * 25}%`,
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [0.8, 1.5, 0.8],
            rotate: [0, 360],
          }}
          transition={{
            duration: 6 + index,
            repeat: Infinity,
            delay: index * 0.7,
          }}
        />
      ))}
    </section>
  );
};

export default Skills;