import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img src="/hero_bg.png" alt="Luxury Concrete Architecture" className="hero-img" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content container">
        <h1 className="hero-title animate-fade-in-up opacity-0">
          Shaping the<br />Future of Space.
        </h1>
        <p className="hero-subtitle animate-fade-in-up opacity-0 delay-100">
          A multi-functional firm by Kamla Corporation. <br/> Since 2022, completing 20+ projects across Architecture, Interior Design, and Construction.
        </p>
        
        <div className="hero-ctas animate-fade-in-up opacity-0 delay-200">
          <a href="#portfolio" className="btn btn-solid hero-btn">Explore Our Work</a>
          <a href="#estimator" className="btn btn-ghost hero-btn">Build Your Estimate</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
