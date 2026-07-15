import React from 'react';
import { Star, CheckCircle, ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <img src="/hero_luxury_renovation.png" alt="Luxury Home Renovation" className="hero-img" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-text fade-in-up">
          <div className="google-rating">
            <div className="stars">
              <Star fill="#F28C28" color="#F28C28" size={20} />
              <Star fill="#F28C28" color="#F28C28" size={20} />
              <Star fill="#F28C28" color="#F28C28" size={20} />
              <Star fill="#F28C28" color="#F28C28" size={20} />
              <Star fill="#F28C28" color="#F28C28" size={20} />
            </div>
            <span><strong>4.9/5</strong> Based on 180+ Reviews</span>
          </div>

          <h1 className="hero-title">
            Transform Your Home with Canada's Trusted Renovation Experts
          </h1>
          
          <p className="hero-subtitle">
            Kitchen renovations, bathroom remodels, basement finishing and complete home transformations delivered on time and on budget.
          </p>
          
          <div className="hero-actions stagger-1 fade-in-up">
            <a href="#quote" className="btn btn-primary">
              Get Free Estimate <ArrowRight size={20} />
            </a>
            <a href="#projects" className="btn btn-outline">
              View Our Projects
            </a>
          </div>

          <div className="trust-badges stagger-2 fade-in-up">
            <div className="badge"><CheckCircle size={18} color="#F28C28" /> Licensed & Insured</div>
            <div className="badge"><CheckCircle size={18} color="#F28C28" /> Free Estimates</div>
            <div className="badge"><CheckCircle size={18} color="#F28C28" /> 15+ Years Experience</div>
            <div className="badge"><CheckCircle size={18} color="#F28C28" /> 500+ Completed Projects</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
