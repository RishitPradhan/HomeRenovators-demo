import React from 'react';
import { ArrowRight } from 'lucide-react';
import './CTABanner.css';

const CTABanner = () => {
  return (
    <section id="quote" className="cta-banner">
      <div className="cta-bg">
        <img src="/hero_luxury_renovation.png" alt="Renovation" className="cta-img" />
        <div className="cta-overlay"></div>
      </div>
      
      <div className="container">
        <div className="cta-content text-center fade-in-up">
          <h2>Ready to Transform Your Home?</h2>
          <p>Schedule a free consultation and let's discuss how we can bring your vision to life.</p>
          <button className="btn btn-primary cta-btn">
            Request Your Free Estimate <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
