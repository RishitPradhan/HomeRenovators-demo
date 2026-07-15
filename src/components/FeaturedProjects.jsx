import React from 'react';
import { MapPin, Calendar, DollarSign, Wrench } from 'lucide-react';
import './FeaturedProjects.css';

const projects = [
  {
    id: 1,
    title: 'Luxury Kitchen Remodel',
    location: 'Toronto, ON',
    budget: '$85k - $100k',
    timeline: '6 Weeks',
    services: 'Kitchen, Flooring, Electrical',
    image: '/kitchen_after.png'
  },
  {
    id: 2,
    title: 'Master Bath Spa Oasis',
    location: 'Oakville, ON',
    budget: '$45k - $60k',
    timeline: '4 Weeks',
    services: 'Bathroom, Plumbing, Tile',
    image: '/bathroom_after.png'
  },
  {
    id: 3,
    title: 'Two-Story Home Addition',
    location: 'Markham, ON',
    budget: '$250k+',
    timeline: '4 Months',
    services: 'Addition, Framing, Roofing',
    image: '/service_addition.png'
  },
  {
    id: 4,
    title: 'Entertainment Basement',
    location: 'Vaughan, ON',
    budget: '$70k - $90k',
    timeline: '5 Weeks',
    services: 'Basement, Home Theater, Bar',
    image: '/service_basement.png'
  }
];

const FeaturedProjects = () => {
  return (
    <section id="projects" className="section section-bg-light">
      <div className="container">
        <div className="section-header text-center mb-lg fade-in-up">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Explore some of our recent transformations across the GTA.</p>
        </div>

        <div className="grid grid-cols-2 projects-grid">
          {projects.map((project, index) => (
            <div key={project.id} className={`project-card fade-in-up stagger-${(index % 2) + 1}`}>
              <div className="project-img-wrapper">
                <img src={project.image} alt={project.title} className="project-img" />
                <div className="project-overlay">
                  <div className="project-details">
                    <div className="detail-item"><MapPin size={16} /> {project.location}</div>
                    <div className="detail-item"><DollarSign size={16} /> {project.budget}</div>
                    <div className="detail-item"><Calendar size={16} /> {project.timeline}</div>
                    <div className="detail-item"><Wrench size={16} /> {project.services}</div>
                  </div>
                  <a href="#contact" className="btn btn-primary mt-md">View Project</a>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
