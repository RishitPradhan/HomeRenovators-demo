import React from 'react';
import './Services.css';

const services = [
  {
    id: 1,
    title: 'Kitchen Renovations',
    description: 'Transform your kitchen into a modern, functional space with custom cabinetry, premium countertops, and high-end finishes.',
    image: '/kitchen_after.png'
  },
  {
    id: 2,
    title: 'Bathroom Renovations',
    description: 'Create your personal spa oasis with luxury showers, freestanding tubs, and elegant tile work.',
    image: '/bathroom_after.png'
  },
  {
    id: 3,
    title: 'Basement Finishing',
    description: 'Maximize your living space with a fully finished basement, perfect for a home theater, gym, or in-law suite.',
    image: '/service_basement.png'
  },
  {
    id: 4,
    title: 'Home Additions',
    description: 'Seamlessly expand your home\'s footprint to accommodate your growing family or changing needs.',
    image: '/service_addition.png'
  },
  {
    id: 5,
    title: 'Whole Home Renovations',
    description: 'Completely reimagine your home with a full-scale renovation that updates both style and function.',
    image: '/hero_luxury_renovation.png'
  },
  {
    id: 6,
    title: 'Custom Remodeling',
    description: 'Bespoke design solutions tailored to your unique vision and lifestyle requirements.',
    image: '/kitchen_before.png' // Using this as placeholder, in real life would be a custom design image
  }
];

const Services = () => {
  return (
    <section id="services" className="section section-bg-light">
      <div className="container">
        <div className="section-header text-center mb-lg fade-in-up">
          <h2 className="section-title">Our Premium Services</h2>
          <p className="section-subtitle">Comprehensive renovation solutions tailored to your Canadian home.</p>
        </div>

        <div className="grid grid-cols-3 services-grid">
          {services.map((service, index) => (
            <div key={service.id} className={`service-card fade-in-up stagger-${(index % 3) + 1}`}>
              <div className="service-img-wrapper">
                <img src={service.image} alt={service.title} className="service-img" />
              </div>
              <div className="service-content glass-card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="service-link">
                  Learn More <span className="arrow">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
