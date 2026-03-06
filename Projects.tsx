import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Code, Database, Globe } from 'lucide-react';
import ScrollAnimations from './ScrollAnimations';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: "Data Visualization Dashboard",
      description: "Interactive dashboard for analyzing and visualizing complex datasets using Python and modern web technologies. Features real-time data processing and dynamic chart generation.",
      technologies: ["Python", "React", "D3.js", "MySQL", "Flask"],
      category: "Data Science",
      icon: Database,
      gradient: "from-purple-500 to-pink-500"
    },
    {
      id: 2,
      title: "E-Commerce Web Application",
      description: "Full-stack e-commerce platform with user authentication, product management, shopping cart functionality, and secure payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
      category: "Full Stack",
      icon: Globe,
      gradient: "from-pink-500 to-purple-600"
    },
    {
      id: 3,
      title: "Machine Learning Predictor",
      description: "Predictive analytics application using machine learning algorithms to forecast trends and patterns in business data with high accuracy.",
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Jupyter"],
      category: "Machine Learning",
      icon: Code,
      gradient: "from-purple-600 to-pink-400"
    },
    {
      id: 4,
      title: "Real-time Chat Application",
      description: "Modern chat application with real-time messaging, file sharing, group chats, and user presence indicators using WebSocket technology.",
      technologies: ["React", "Socket.io", "Node.js", "MongoDB", "JWT"],
      category: "Web Development",
      icon: Globe,
      gradient: "from-pink-400 to-purple-500"
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "Responsive portfolio website showcasing projects and skills with stunning animations, smooth scrolling, and modern design principles.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      category: "Frontend",
      icon: Code,
      gradient: "from-purple-500 to-pink-600"
    },
    {
      id: 6,
      title: "Academic Management System",
      description: "Comprehensive system for managing student records, course enrollment, grade tracking, and academic reporting for educational institutions.",
      technologies: ["Python", "Django", "PostgreSQL", "Bootstrap", "Chart.js"],
      category: "Web Application",
      icon: Database,
      gradient: "from-pink-600 to-purple-400"
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollAnimations>
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold gradient-text mb-6">Featured Projects</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
            <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto">
              Showcasing my passion for creating innovative solutions through code
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="glass-effect glow-border rounded-2xl overflow-hidden group hover:bg-purple-500/5 transition-all duration-500 relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 0 50px rgba(139, 92, 246, 0.4)"
                }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
                />

                <div className="relative z-10 p-8">
                  {/* Project header */}
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-br ${project.gradient} rounded-full flex items-center justify-center`}
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{ 
                        rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                        scale: { duration: 4, repeat: Infinity }
                      }}
                    >
                      <project.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <motion.span
                      className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    >
                      {project.category}
                    </motion.span>
                  </div>

                  {/* Project title */}
                  <motion.h3
                    className="text-2xl font-bold text-white mb-4 group-hover:gradient-text transition-all duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                  >
                    {project.title}
                  </motion.h3>

                  {/* Project description */}
                  <motion.p
                    className="text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors duration-300"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                  >
                    {project.description}
                  </motion.p>

                  {/* Technologies */}
                  <motion.div
                    className="flex flex-wrap gap-2 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.6 }}
                  >
                    {project.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        className="px-3 py-1 bg-gray-800/50 border border-gray-700/50 rounded-full text-gray-300 text-sm font-medium hover:bg-purple-500/20 hover:border-purple-500/30 hover:text-purple-300 transition-all duration-300"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 + 0.8 + techIndex * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>

                  {/* Action buttons */}
                  <motion.div
                    className="flex space-x-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.8 }}
                  >
                    <motion.button
                      className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-300 group/btn"
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 0 20px rgba(139, 92, 246, 0.6)"
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                      <span>Code</span>
                    </motion.button>
                    
                    <motion.button
                      className="flex items-center space-x-2 px-4 py-2 border-2 border-purple-500 rounded-lg text-purple-400 font-medium hover:bg-purple-500/10 hover:border-pink-500 hover:text-pink-400 transition-all duration-300 group/btn"
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 0 20px rgba(236, 72, 153, 0.4)"
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                      <span>Demo</span>
                    </motion.button>
                  </motion.div>
                </div>

                {/* Hover effect overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
                />
              </motion.div>
            ))}
          </div>

          {/* Call to action */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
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
              onClick={() => window.open('https://github.com', '_blank')}
            >
              View All Projects on GitHub
            </motion.button>
          </motion.div>
        </ScrollAnimations>
      </div>

      {/* Floating project elements */}
      {[...Array(6)].map((_, index) => (
        <motion.div
          key={index}
          className="absolute w-3 h-3 bg-purple-400/30 rounded-full"
          style={{
            left: `${15 + index * 15}%`,
            top: `${25 + (index % 2) * 30}%`,
          }}
          animate={{
            y: [0, -60, 0],
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.4, 0.8],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 7 + index,
            repeat: Infinity,
            delay: index * 1.2,
          }}
        />
      ))}
    </section>
  );
};

export default Projects;