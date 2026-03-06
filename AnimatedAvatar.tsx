import React from 'react';
import { motion } from 'framer-motion';

const AnimatedAvatar: React.FC = () => {
  return (
    <div className="relative w-48 h-48 mx-auto mb-8">
      {/* Outer rotating ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-purple-500/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Middle pulsing ring */}
      <motion.div
        className="absolute inset-2 rounded-full border border-pink-500/40"
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      
      {/* Inner gradient circle */}
      <motion.div
        className="absolute inset-4 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-purple-700 p-1"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.05, 1]
        }}
        transition={{ 
          rotate: { duration: 15, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity }
        }}
      >
        {/* Avatar content */}
        <div className="w-full h-full rounded-full bg-black flex items-center justify-center relative overflow-hidden">
          {/* Geometric pattern */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            {/* Central diamond */}
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 transform rotate-45"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [45, 405]
              }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            
            {/* Orbiting dots */}
            {[0, 60, 120, 180, 240, 300].map((angle, index) => (
              <motion.div
                key={index}
                className="absolute w-3 h-3 bg-purple-400 rounded-full"
                style={{
                  transformOrigin: '0 0',
                }}
                animate={{
                  rotate: [angle, angle + 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                  delay: index * 0.2
                }}
                initial={{
                  x: 40 * Math.cos((angle * Math.PI) / 180),
                  y: 40 * Math.sin((angle * Math.PI) / 180),
                }}
              />
            ))}
          </motion.div>
          
          {/* Initials */}
          <motion.div
            className="relative z-10 text-2xl font-bold gradient-text"
            animate={{ 
              scale: [1, 1.1, 1],
              textShadow: [
                "0 0 10px rgba(139, 92, 246, 0.5)",
                "0 0 20px rgba(139, 92, 246, 1)",
                "0 0 10px rgba(139, 92, 246, 0.5)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            VMJ
          </motion.div>
        </div>
      </motion.div>
      
      {/* Floating particles around avatar */}
      {[...Array(8)].map((_, index) => (
        <motion.div
          key={index}
          className="absolute w-2 h-2 bg-purple-400 rounded-full"
          style={{
            left: `${50 + 60 * Math.cos((index * 45 * Math.PI) / 180)}%`,
            top: `${50 + 60 * Math.sin((index * 45 * Math.PI) / 180)}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: index * 0.2,
          }}
        />
      ))}
      
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: [
            "0 0 30px rgba(139, 92, 246, 0.3)",
            "0 0 60px rgba(236, 72, 153, 0.5)",
            "0 0 30px rgba(139, 92, 246, 0.3)"
          ]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
    </div>
  );
};

export default AnimatedAvatar;