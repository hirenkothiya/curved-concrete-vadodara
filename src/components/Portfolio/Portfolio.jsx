import React, { useState } from 'react';
import { Play } from 'lucide-react';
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

      <div className="portfolio-grid container">
        {filteredProjects.map(project => (
          <div key={project.id} className={`portfolio-item ${project.size}`}>
            <img src={project.img} alt={project.title} className="portfolio-img" />
            <div className="portfolio-overlay">
              <div className="portfolio-info">
                <span className="portfolio-category">{project.category}</span>
                <h3 className="portfolio-item-title">{project.title}</h3>
              </div>
              {project.has3D && (
                <div className="virtual-tour-badge">
                  <Play fill="currentColor" size={16} className="play-icon" />
                  3D Tour
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
