import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Cpu, Globe, Database, Terminal } from 'lucide-react';
import './Skills.css';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Code2 size={24} />,
    skills: ['React.js', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Framer Motion', 'Redux Toolkit', 'Sass/SCSS'],
  },
  {
    title: 'Backend & Databases',
    icon: <Database size={24} />,
    skills: ['Node.js', 'Express.js', 'MongoDB', 'Firebase', 'RESTful APIs', 'GraphQL'],
  },
  {
    title: 'Tools & Workflows',
    icon: <Terminal size={24} />,
    skills: ['Vite', 'Git & GitHub', 'Figma', 'npm/pnpm', 'Responsive Design', 'Chrome DevTools'],
  },
];

// Interactive 3D tilt card component using React ref mouse tracking
const TiltCard = ({ children, className }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // Mouse x position relative to card
    const y = e.clientY - rect.top;  // Mouse y position relative to card

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation angles (max 15 degrees)
    const rotateX = ((centerY - y) / centerY) * 12;
    const rotateY = ((x - centerX) / centerX) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    // Calculate spotlight position
    const glow = card.querySelector('.card-glow-spot');
    if (glow) {
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;
      glow.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    
    const glow = card.querySelector('.card-glow-spot');
    if (glow) {
      glow.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`tilt-card-wrapper ${className}`}
      style={{ transition: 'transform 0.15s ease-out' }}
    >
      <div className="card-glow-spot" />
      {children}
    </div>
  );
};

const Skills = () => {
  // Motion container triggers
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    },
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="glow-spot glow-primary" style={{ top: '30%', left: '80%' }} />
      
      <div className="section-header">
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">
          The technologies I work with regularly and use to build complex user interfaces.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="skills-grid"
      >
        {skillCategories.map((category, index) => (
          <motion.div key={index} variants={itemVariants} className="skills-card-container">
            <TiltCard className="skills-card interactive-card">
              <div className="skills-card-icon-box">
                {category.icon}
              </div>
              <h3 className="skills-card-title">{category.title}</h3>
              <ul className="skills-list">
                {category.skills.map((skill, sIndex) => (
                  <li key={sIndex} className="skills-item">
                    <span className="skills-dot" />
                    {skill}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
