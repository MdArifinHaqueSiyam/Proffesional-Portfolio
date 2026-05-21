import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, X } from 'lucide-react';
import './Projects.css';

const projectsData = [
  {
    id: 1,
    title: 'Aetherial Analytics Dashboard',
    category: 'React',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    description: 'An ultra-modern, animated analytics dashboard featuring live tracking charts and interactive data widgets. It incorporates a premium glass morphism design system.',
    tags: ['React', 'Framer Motion', 'ChartJS', 'CSS Modules'],
    liveLink: 'https://example.com',
    gitLink: 'https://github.com'
  },
  {
    id: 2,
    title: 'Nova Realtime Chat Platform',
    category: 'Fullstack',
    image: 'https://play-lh.googleusercontent.com/FEj41MXgk3kKo7kv7EI7e039zJEWO5vaDQtiZPK21cqyw5F4AtCetNjm0sRP07mcsQ',
    description: 'A real-time messaging platform supporting both group and private conversations. It features read and delivery indicators, an intuitive emoji prompt system, and seamless drag-and-drop file sharing — designed for smooth and engaging user interactions.',
    tags: ['React', 'NodeJS', 'Socket.io', 'MongoDB'],
    liveLink: 'https://example.com',
    gitLink: 'https://github.com'
  },
  {
    id: 3,
    title: 'Nebula eCommerce Gateway',
    category: 'Fullstack',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=600&q=80',
    description: 'A high-performance e-commerce platform built with interactive 3D product cards. The system supports real-time shopping cart management and a fully integrated Stripe checkout flow — delivering a modern, immersive, and secure purchasing experience.',
    tags: ['React', 'Redux', 'Express', 'Stripe API'],
    liveLink: 'https://example.com',
    gitLink: 'https://github.com'
  },
  {
    id: 4,
    title: 'Starlight Space Calendar',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
    description: 'A feature-rich mobile app designed for space lovers. It fetches stunning NASAs astronomy pictures and provides real-time notifications about planetary transits, moon phases, meteor showers, and other celestial events — keeping users connected to the universe, moment by moment.',
    tags: ['React Native', 'Expo', 'NASA API', 'Reanimated'],
    liveLink: 'https://example.com',
    gitLink: 'https://github.com'
  }
];

const categories = ['All', 'React', 'Fullstack', 'Mobile'];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  // Filter projects
  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="section projects-section">
      <div className="glow-spot glow-secondary" style={{ top: '40%', left: '-10%' }} />

      <div className="section-header">
        <h2 className="section-title">My Projects</h2>
        <p className="section-subtitle">
          A selection of the work I have completed and the projects that demonstrate my technical skills.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="projects-filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`filter-tab-btn interactive-card ${selectedCategory === cat ? 'active' : ''}`}
          >
            {cat}
            {selectedCategory === cat && (
              <motion.span
                layoutId="activeFilterIndicator"
                className="filter-active-indicator"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div 
        layout 
        className="projects-grid"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="project-card-wrapper"
            >
              <div 
                className="project-card glass-card interactive-card"
                onClick={() => setActiveModalProject(project)}
              >
                <div className="project-image-box">
                  <img src={project.image} alt={project.title} className="project-img" loading="lazy" />
                  <div className="project-hover-overlay">
                    <span className="project-overlay-view-btn">
                      <Eye size={20} />
                      View Details
                    </span>
                  </div>
                </div>

                <div className="project-card-info">
                  <span className="project-card-category">{project.category}</span>
                  <h3 className="project-card-title">{project.title}</h3>
                  <div className="project-card-tags">
                    {project.tags.slice(0, 3).map((t, idx) => (
                      <span key={idx} className="project-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Details Expansion Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="project-modal-backdrop"
            onClick={() => setActiveModalProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="project-modal-content glass-card"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setActiveModalProject(null)} 
                className="project-modal-close-btn interactive-card"
                aria-label="Close Modal"
              >
                <X size={20} />
              </button>

              <div className="project-modal-grid">
                <div className="project-modal-image-box">
                  <img src={activeModalProject.image} alt={activeModalProject.title} className="project-modal-img" />
                </div>
                
                <div className="project-modal-info">
                  <span className="project-modal-category">{activeModalProject.category}</span>
                  <h3 className="project-modal-title">{activeModalProject.title}</h3>
                  
                  <p className="project-modal-desc">
                    {activeModalProject.description}
                  </p>

                  <div className="project-modal-tags">
                    {activeModalProject.tags.map((t, idx) => (
                      <span key={idx} className="project-tag">{t}</span>
                    ))}
                  </div>

                  <div className="project-modal-actions">
                    <a href={activeModalProject.liveLink} target="_blank" rel="noreferrer" className="btn btn-primary interactive-card">
                      Live Demo <ExternalLink size={16} style={{ marginLeft: 8 }} />
                    </a>
                    <a href={activeModalProject.gitLink} target="_blank" rel="noreferrer" className="btn btn-secondary interactive-card">
                      Source Code <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 8 }}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
