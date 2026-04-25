import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Estimator.css';

const Estimator = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    type: '',
    sqft: 1000,
    finish: ''
  });

  const [estimate, setEstimate] = useState(null);

  const calculateEstimate = () => {
    // Base rate in INR
    let baseRate = formData.type === 'Commercial' ? 2500 : 2000;
    if (formData.type === 'Interior') baseRate = 1200;

    let multiplier = 1;
    if (formData.finish === 'Premium') multiplier = 1.3;
    if (formData.finish === 'Ultra-Luxury') multiplier = 1.8;

    const min = Math.round((baseRate * formData.sqft * multiplier) * 0.9);
    const max = Math.round((baseRate * formData.sqft * multiplier) * 1.1);
    
    setEstimate({
      min: new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(min),
      max: new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(max)
    });
    setStep(4);
  };

  const variants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <section id="estimator" className="estimator section">
      <div className="container">
        <div className="estimator-wrapper">
          <div className="estimator-content">
            <h2 className="section-title">Bring Your Vision to Life</h2>
            <p className="estimator-desc">
              Use our interactive tool to get a preliminary project estimate. 
              Our transparent pricing model ensures no surprises. Values are in INR.
            </p>
          </div>

          <div className="estimator-card">
            <div className="progress-bar">
              <motion.div 
                className="progress-fill" 
                initial={{ width: 0 }}
                animate={{ width: `${(step / 4) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <div className="form-content" style={{position: 'relative', overflow: 'hidden'}}>
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" className="form-step" variants={variants} initial="initial" animate="animate" exit="exit">
                    <h3>What are we building?</h3>
                    <div className="options-grid">
                      {['Residential', 'Commercial', 'Interior'].map(type => (
                        <button 
                          key={type}
                          className={`option-btn ${formData.type === type ? 'selected' : ''}`}
                          onClick={() => { setFormData({...formData, type}); setTimeout(() => setStep(2), 300); }}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" className="form-step" variants={variants} initial="initial" animate="animate" exit="exit">
                    <h3>Estimated Square Footage</h3>
                    <div className="slider-container">
                      <input 
                        type="range" 
                        min="500" 
                        max="20000" 
                        step="100" 
                        value={formData.sqft}
                        onChange={(e) => setFormData({...formData, sqft: parseInt(e.target.value)})}
                        className="range-slider"
                      />
                      <div className="sqft-display">
                        <span>{formData.sqft.toLocaleString('en-IN')} sq ft</span>
                      </div>
                    </div>
                    <div className="step-actions">
                      <button className="btn-ghost-dark text-sm" onClick={() => setStep(1)}>Back</button>
                      <button className="btn-solid" onClick={() => setStep(3)}>Next <ArrowRight size={16} style={{marginLeft: '8px'}}/></button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" className="form-step" variants={variants} initial="initial" animate="animate" exit="exit">
                    <h3>Desired Finish Level</h3>
                    <div className="options-grid">
                      {['Standard', 'Premium', 'Ultra-Luxury'].map(finish => (
                        <button 
                          key={finish}
                          className={`option-btn ${formData.finish === finish ? 'selected' : ''}`}
                          onClick={() => { setFormData({...formData, finish}); }}
                        >
                          {finish}
                        </button>
                      ))}
                    </div>
                    <div className="step-actions">
                      <button className="btn-ghost-dark text-sm" onClick={() => setStep(2)}>Back</button>
                      <button 
                        className="btn-solid" 
                        onClick={calculateEstimate}
                        disabled={!formData.finish}
                      >
                        Calculate
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 4 && estimate && (
                  <motion.div key="step4" className="form-step result-step" variants={variants} initial="initial" animate="animate" exit="exit">
                    <CheckCircle2 size={48} className="success-icon" />
                    <h3>Project Estimate</h3>
                    <div className="estimate-range">
                      {estimate.min} - {estimate.max}
                    </div>
                    <p className="result-disclaimer">*This is a preliminary baseline estimate in INR. Final costs depend on site conditions and material selections.</p>
                    <button className="btn-solid w-full">Book Consultation</button>
                    <button className="btn-text" onClick={() => {setStep(1); setFormData({type: '', sqft: 1000, finish: ''}); setEstimate(null);}}>Recalculate</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Estimator;
