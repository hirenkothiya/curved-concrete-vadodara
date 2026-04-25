import React from 'react';
import { motion } from 'framer-motion';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-grid">
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title">About Us</h2>
            <p className="about-desc">
              Since our establishment in 2022, we have successfully completed over 20 projects in the architecture, interior design, and construction industry. As a young and dynamic team of experts, we are committed to showcasing our potential and expertise in the industry. To this end, we are pleased to offer free consultations to new house, flat, or office owners seeking guidance.
            </p>
            <p className="about-desc">
              Our operations are research and technology-driven, characterized by curiosity, determination, and innovation. We are committed to daily positive impact, ethical conduct, and continuous improvement.
            </p>
          </motion.div>

          <motion.div 
            className="about-mission"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="mission-title">Mission & Vision</h3>
            <ul className="mission-list">
              <li>
                <strong>Superior Design:</strong> Our objective is to deliver superior design, innovative structures, and stunning interiors to a diverse clientele.
              </li>
              <li>
                <strong>Technology-Driven:</strong> We are developing a technology-driven labor and construction management system to provide clients with real-time project updates.
              </li>
              <li>
                <strong>Expansion:</strong> Aiming for nationwide deployment across India within the next three years.
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
