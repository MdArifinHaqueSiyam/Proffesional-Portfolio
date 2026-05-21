import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, GraduationCap } from 'lucide-react';
import './Timeline.css';

const timelineData = [
  {
    id: 1,
    role: 'Senior Frontend Developer',
    company: 'TechCorp Solutions',
    period: '2024 - Present',
    description: 'Architecting, developing, and overseeing enterprise-grade, large-scale web applications using a modern tech stack — React, Redux, and Next.js. Focused on performance, scalability, and maintainable code structures.',
    icon: <Briefcase size={18} />
  },
  {
    id: 2,
    role: 'Frontend Engineer',
    company: 'Creative Web Labs',
    period: '2022 - 2024',
    description: 'Led the development of premium animations and responsive glass-morphism user interfaces. Achieved a 30% reduction in page load time.',
    icon: <Briefcase size={18} />
  },
  {
    id: 3,
    role: 'Web Application Developer',
    company: 'DevSphere Agency',
    period: '2020 - 2022',
    description: 'Developed websites with JavaScript (ES6+) and CSS integration, and worked with backend APIs.',
    icon: <Briefcase size={18} />
  },
  {
    id: 4,
    role: 'B.Sc. in Computer Science',
    company: 'University of Science & Tech',
    period: '2016 - 2020',
    description: 'Graduated with a degree in Computer Science and Engineering. Developed a solid foundation in Data Structures, Algorithms, and Object-Oriented Programming (OOP) — enabling efficient problem-solving and scalable software design.',
    icon: <GraduationCap size={18} />
  }
];

const Timeline = () => {
  return (
    <section id="timeline" className="section timeline-section">
      <div className="glow-spot glow-primary" style={{ top: '60%', left: '75%' }} />
      
      <div className="section-header">
        <h2 className="section-title">My Journey</h2>
        <p className="section-subtitle">
          A timeline of the key chapters and achievements from my educational journey and professional career.
        </p>
      </div>

      <div className="timeline-container">
        {/* Timeline vertical path */}
        <div className="timeline-line" />

        {/* Timeline items */}
        {timelineData.map((item, index) => {
          const isEven = index % 2 === 0;
          
          return (
            <div 
              key={item.id} 
              className={`timeline-item ${isEven ? 'left' : 'right'}`}
            >
              {/* Center icon mark */}
              <div className="timeline-icon-box">
                {item.icon}
              </div>

              {/* Card wrapper */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
                className="timeline-card glass-card interactive-card"
              >
                <div className="timeline-card-header">
                  <span className="timeline-card-period">
                    <Calendar size={14} style={{ marginRight: 6 }} />
                    {item.period}
                  </span>
                </div>
                <h3 className="timeline-card-role">{item.role}</h3>
                <h4 className="timeline-card-company">{item.company}</h4>
                <p className="timeline-card-desc">{item.description}</p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Timeline;
