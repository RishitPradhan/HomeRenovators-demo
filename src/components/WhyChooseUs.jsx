import React from 'react';
import { Award, ShieldCheck, DollarSign, UserCheck, ThumbsUp, FileSignature, Clock, MapPin } from 'lucide-react';
import './WhyChooseUs.css';

const reasons = [
  { icon: <Award size={32} />, title: '15+ Years Experience', desc: 'A decade and a half of transforming Canadian homes.' },
  { icon: <ShieldCheck size={32} />, title: 'Licensed & Insured', desc: 'Full coverage for your peace of mind and protection.' },
  { icon: <DollarSign size={32} />, title: 'Transparent Pricing', desc: 'No hidden fees. Detailed quotes from day one.' },
  { icon: <UserCheck size={32} />, title: 'Dedicated Project Manager', desc: 'One point of contact throughout your renovation.' },
  { icon: <ThumbsUp size={32} />, title: 'Quality Craftsmanship', desc: 'Premium materials and expert installation.' },
  { icon: <FileSignature size={32} />, title: 'Warranty on Work', desc: 'We stand by our work with comprehensive warranties.' },
  { icon: <Clock size={32} />, title: 'On-Time Completion', desc: 'Strict adherence to project timelines and schedules.' },
  { icon: <MapPin size={32} />, title: 'Local Canadian Team', desc: 'Proudly serving homeowners across the GTA.' }
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="section">
      <div className="container">
        <div className="section-header text-center mb-lg fade-in-up">
          <h2 className="section-title">Why Choose NorthBuild?</h2>
          <p className="section-subtitle">We deliver excellence, transparency, and peace of mind.</p>
        </div>

        <div className="grid grid-cols-4 why-us-grid">
          {reasons.map((reason, index) => (
            <div key={index} className={`reason-card fade-in-up stagger-${(index % 4) + 1}`}>
              <div className="reason-icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
