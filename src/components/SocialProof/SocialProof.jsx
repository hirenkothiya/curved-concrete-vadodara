import React, { useState, useEffect } from 'react';
import './SocialProof.css';

const testimonials = [
  {
    quote: "Curved Concrete transformed our vision into a stunning reality. Their attention to detail and commitment to quality are truly remarkable.",
    author: "Aarav Patel",
    role: "Client"
  },
  {
    quote: "The team at Curved Concrete was incredibly professional and creative. They made the entire process smooth and stress-free, and the results exceeded our expectations.",
    author: "Nilay Sharma",
    role: "Client"
  },
  {
    quote: "From the initial consultation to the final touches, Curved Concrete demonstrated exceptional expertise and dedication. We are thrilled with our new space!",
    author: "Roshni Kapoor",
    role: "Client"
  }
];

const SocialProof = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="social-proof section">
      <div className="container">
        <div className="proof-grid">
          <div className="testimonials-col">
            <h2 className="section-title sm-title">Client Trust</h2>
            <div className="testimonial-carousel" style={{position: 'relative', height: '250px'}}>
              {testimonials.map((t, index) => (
                <div 
                  key={index} 
                  className="testimonial" 
                  style={{
                    position: 'absolute', 
                    top: 0, left: 0, 
                    opacity: index === currentIndex ? 1 : 0, 
                    transition: 'opacity 1s ease-in-out',
                    pointerEvents: index === currentIndex ? 'auto' : 'none'
                  }}
                >
                  <p className="quote">"{t.quote}"</p>
                  <div className="author-info">
                    <span className="author-name">{t.author}</span>
                    <span className="author-role">{t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="logos-col">
            <h2 className="section-title sm-title">Founder's Message</h2>
            <div className="founder-message">
              <h3 style={{fontFamily: 'var(--font-header)', fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-dark)'}}>
                Mr. Udit Muni <span style={{fontSize: '0.8rem', color: 'var(--concrete-mid)', marginLeft: '10px'}}>FOUNDER & MD</span>
              </h3>
              <p style={{color: 'var(--concrete-dark)', lineHeight: '1.6', marginBottom: '1rem'}}>
                "Indian people are very cultured and rooted; they build homes with emotion. To balance their sentiments with practicality, I created this brand for the people of India."
              </p>
              <p style={{color: 'var(--concrete-dark)', lineHeight: '1.6'}}>
                Early industry experience revealed a burgeoning niche market stemming from the high cost of luxury goods and materials, leading to homeowner confusion regarding optimal choices. We're here to solve that.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
