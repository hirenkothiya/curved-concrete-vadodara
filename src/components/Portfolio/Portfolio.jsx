import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Portfolio.css';

const projects = [
  { id: 1, title: 'Twin house bungalow - Ahmedabad', category: 'Architecture', img: 'https://curvedconcrete.com/src/img/portfolio/AAC1.jpeg', size: 'large', has3D: false },
  { id: 2, title: 'Project Chitrang - Dakor', category: 'Architecture', img: 'https://curvedconcrete.com/src/img/portfolio/AAC2.jpeg', size: 'tall', has3D: false },
  { id: 3, title: 'Madhav Villa - Anand', category: 'Interior', img: 'https://curvedconcrete.com/src/img/portfolio/INT%20(1).jpeg', size: 'wide', has3D: true },
  { id: 4, title: 'Commercial Office Project - Vadodara', category: 'Interior', img: 'https://curvedconcrete.com/src/img/portfolio/CO1.jpeg', size: 'square', has3D: false },
  { id: 5, title: 'The Soft House - Vadodara', category: 'Interior', img: 'https://curvedconcrete.com/src/img/portfolio/TSH%20(1).jpeg', size: 'tall', has3D: true },
  { id: 6, title: 'THE HEIGHTS - Luxury Residence - Dakor', category: 'Architecture', img: 'https://curvedconcrete.com/src/img/portfolio/TH%20(1).jpeg', size: 'large', has3D: false },
];

const categories = ['All', 'Architecture', 'Interior', 'Renovation', 'Other projects'];

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [active3D, setActive3D] = useState(null);

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="portfolio section">
      <div className="container">
        <div className="portfolio-header">
          <h2 className="section-title">Selected Works</h2>
          <div className="portfolio-filters">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <motion.div layout className="portfolio-grid container">
        <AnimatePresence>
          {filteredProjects.map(project => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={project.id} 
              className={`portfolio-item ${project.size}`}
            >
              <img src={project.img} alt={project.title} className="portfolio-img" />
              <div className="portfolio-overlay">
                <div className="portfolio-info">
                  <span className="portfolio-category">{project.category}</span>
                  <h3 className="portfolio-item-title">{project.title}</h3>
                </div>
                {project.has3D && (
                  <button className="virtual-tour-badge" onClick={() => setActive3D(project)}>
                    <Play fill="currentColor" size={16} className="play-icon" />
                    Launch 3D
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* 3D Modal */}
      <AnimatePresence>
        {active3D && (
          <motion.div 
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="modal-content">
              <button className="close-modal" onClick={() => setActive3D(null)}><X size={24} /></button>
              <div className="modal-3d-container">
                <div className="placeholder-3d">
                  <motion.div 
                    animate={{ rotateY: 360 }} 
                    transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                    className="cube"
                  >
                    Interactive 3D View for {active3D.title}
                  </motion.div>
                  <p>3D WebGL viewer integration required (e.g. Three.js / Matterport)</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
