import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="watermark">CURVED</div>
      <div className="container relative z-10">
        <div className="footer-grid">
          
          <div className="footer-brand">
            <h3 className="footer-logo">CURVED<span>CONCRETE</span></h3>
            <p className="footer-tagline">Shaping the Future of Space.</p>
            <div className="contact-info">
              <p>Uditmuniinfrawork21@gmail.com</p>
              <p>+91 95337557444</p>
            </div>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><a href="#services">Services</a></li>
              <li><a href="#portfolio">Work</a></li>
              <li><a href="#estimator">Estimate</a></li>
              <li><a href="#">About Us</a></li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-heading">Social</h4>
            <ul className="footer-links">
              <li><a href="#">Instagram</a></li>
              <li><a href="#">LinkedIn</a></li>
              <li><a href="#">ArchDaily</a></li>
              <li><a href="#">Pinterest</a></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4 className="footer-heading">Join our architectural digest.</h4>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email Address" required />
              <button type="submit" className="submit-btn"><ArrowRight size={20} /></button>
            </form>
            <p className="newsletter-disclaimer">Insights on modern architecture, delivered monthly.</p>
          </div>

        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Curved Concrete. All Rights Reserved. Developed and managed by Hiren Kothiya.</p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
