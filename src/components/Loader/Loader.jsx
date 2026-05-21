import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Loader.css';

const Loader = ({ finishLoading }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1500; // 1.5 seconds loading
    const intervalTime = 15;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setCount((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            finishLoading();
          }, 300); // Small buffer before finishing
          return 100;
        }
        return Math.floor(next);
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [finishLoading]);

  // Logo drawing animation variants
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { 
        duration: 1.5,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div 
      className="loader-wrapper"
      exit={{ 
        y: '-100vh',
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }
      }}
    >
      <div className="loader-content">
        <svg className="loader-logo" viewBox="0 0 100 100" width="120" height="120">
          {/* Hexagon Outline */}
          <motion.polygon
            points="50,5 90,28 90,72 50,95 10,72 10,28"
            fill="none"
            stroke="url(#logo-grad)"
            strokeWidth="3"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
          />
          {/* Inner initials "A" */}
          <motion.path
            d="M 35,68 L 50,32 L 65,68 M 42,52 L 58,52"
            fill="none"
            stroke="url(#logo-grad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
          />
          
          <defs>
            <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="var(--secondary)" />
            </linearGradient>
          </defs>
        </svg>

        <motion.div 
          className="counter-text"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {count}%
        </motion.div>

        <div className="progress-bar-container">
          <motion.div 
            className="progress-bar-fill"
            initial={{ width: '0%' }}
            animate={{ width: `${count}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;
