import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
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
    let baseRate = formData.type === 'Commercial' ? 300 : 250;
    if (formData.type === 'Interior') baseRate = 150;

    let multiplier = 1;
    if (formData.finish === 'Premium') multiplier = 1.3;
    if (formData.finish === 'Ultra-Luxury') multiplier = 1.8;

    const min = Math.round((baseRate * formData.sqft * multiplier) * 0.9);
    const max = Math.round((baseRate * formData.sqft * multiplier) * 1.1);
    
    setEstimate({
      min: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(min),
      max: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(max)
    });
    setStep(4);
  };

  return (
    <section id="estimator" className="estimator section">
      <div className="container">
        <div className="estimator-wrapper">
          <div className="estimator-content">
            <h2 className="section-title">Bring Your Vision to Life</h2>
            <p className="estimator-desc">
              Use our interactive tool to get a preliminary project estimate. 
              Our transparent pricing model ensures no surprises.
            </p>
          </div>

          <div className="estimator-card">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(step / 4) * 100}%` }}></div>
            </div>

            <div className="form-content">
              {step === 1 && (
                <div className="form-step animate-fade-in-up">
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
                </div>
              )}

              {step === 2 && (
                <div className="form-step animate-fade-in-up">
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
                      <span>{formData.sqft.toLocaleString()} sq ft</span>
                    </div>
                  </div>
                  <div className="step-actions">
                    <button className="btn-ghost-dark text-sm" onClick={() => setStep(1)}>Back</button>
                    <button className="btn-solid" onClick={() => setStep(3)}>Next <ArrowRight size={16} style={{marginLeft: '8px'}}/></button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="form-step animate-fade-in-up">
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
                </div>
              )}

              {step === 4 && estimate && (
                <div className="form-step result-step animate-fade-in-up">
                  <CheckCircle2 size={48} className="success-icon" />
                  <h3>Project Estimate</h3>
                  <div className="estimate-range">
                    {estimate.min} - {estimate.max}
                  </div>
                  <p className="result-disclaimer">*This is a preliminary baseline estimate. Final costs depend on site conditions and material selections.</p>
                  <button className="btn-solid w-full">Book Consultation</button>
                  <button className="btn-text" onClick={() => {setStep(1); setFormData({type: '', sqft: 1000, finish: ''}); setEstimate(null);}}>Recalculate</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Estimator;
