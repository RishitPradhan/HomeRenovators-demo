import React from 'react';
import './ProcessTimeline.css';

const steps = [
  { num: '01', title: 'Consultation', desc: 'We meet to discuss your vision, budget, and timeline.' },
  { num: '02', title: 'Design', desc: 'Our team creates detailed plans and 3D renderings.' },
  { num: '03', title: 'Detailed Quote', desc: 'You receive a transparent, itemized fixed-price quote.' },
  { num: '04', title: 'Construction', desc: 'Expert builders bring your renovation to life.' },
  { num: '05', title: 'Final Walkthrough', desc: 'We ensure every detail meets our premium standards.' }
];

const ProcessTimeline = () => {
  return (
    <section id="process" className="section section-bg-light">
      <div className="container">
        <div className="section-header text-center mb-xl fade-in-up">
          <h2 className="section-title">Our Proven Process</h2>
          <p className="section-subtitle">A seamless journey from concept to completion.</p>
        </div>

        <div className="timeline-container fade-in-up">
          <div className="timeline-line"></div>
          <div className="timeline-steps">
            {steps.map((step, index) => (
              <div key={index} className="timeline-step">
                <div className="step-number">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
