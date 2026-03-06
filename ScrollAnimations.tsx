import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ScrollAnimationsProps {
  children: React.ReactNode;
  className?: string;
}

const ScrollAnimations: React.FC<ScrollAnimationsProps> = ({ children, className = '' }) => {
  const { scrollYProgress } = useScroll();
  const [scrollY, setScrollY] = useState(0);

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [1, 0.8, 0.8, 0.6]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.95, 0.9]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      className={className}
      style={{ opacity, scale }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
      
      {/* Scroll-based floating elements */}
      <motion.div
        className="absolute -top-10 -right-10 w-6 h-6 bg-purple-500/30 rounded-full"
        style={{ rotate }}
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      
      <motion.div
        className="absolute -bottom-10 -left-10 w-4 h-4 bg-pink-500/40 transform rotate-45"
        style={{ 
          y: useTransform(scrollYProgress, [0, 1], [0, -100]),
          rotate: useTransform(scrollYProgress, [0, 1], [45, 405])
        }}
      />
    </motion.div>
  );
};

export default ScrollAnimations;