import React from 'react';
import { Compass, Hammer, Armchair, MonitorCheck } from 'lucide-react';
import './Services.css';

const servicesData = [
  {
    title: 'Architectural Vision',
    description: 'From conceptual sketches to precise blueprints, we sculpt spaces that defy convention while honoring function.',
    icon: <Compass size={48} strokeWidth={1} />
  },
  {
    title: 'Precision Construction',
    description: 'End-to-end building with an unwavering focus on structural integrity and sustainable, low-carbon materials.',
    icon: <Hammer size={48} strokeWidth={1} />
  },
  {
    title: 'Curated Interiors',
    description: 'Bespoke interior design blending raw textures like exposed concrete with warm, modern luxury accents.',
    icon: <Armchair size={48} strokeWidth={1} />
  },
  {
    title: 'Transparent Management',
    description: 'Access our Client Portal for real-time project timelines, daily site photos, and live budget tracking.',
    icon: <MonitorCheck size={48} strokeWidth={1} />
  }
];

const Services = () => {
  return (
    <section id="services" className="services section container">
      <div className="services-header">
        <h2 className="section-title">The Foundation<br/>of Excellence</h2>
        <p className="section-subtitle">A multi-disciplinary approach to shaping the environment around you.</p>
      </div>

      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
