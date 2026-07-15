import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const reviews = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    location: 'Toronto, ON',
    text: 'NorthBuild transformed our outdated kitchen into a modern masterpiece. The attention to detail and professionalism of the team was outstanding from start to finish.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=a042581f4e29026704d'
  },
  {
    id: 2,
    name: 'David & Lisa Chen',
    location: 'Markham, ON',
    text: 'We hired them for a full basement finishing project. They delivered exactly what they promised, on budget, and the quality exceeded our expectations.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=a042581f4e29026024d'
  },
  {
    id: 3,
    name: 'Robert Thompson',
    location: 'Mississauga, ON',
    text: 'The best contractor experience I have ever had. The project manager communicated daily, and the craftsmanship on our bathroom remodel is flawless.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=a04258a2462d826712d'
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section id="reviews" className="section">
      <div className="container">
        <div className="section-header text-center mb-lg fade-in-up">
          <h2 className="section-title">Client Testimonials</h2>
          <p className="section-subtitle">Hear what our satisfied homeowners have to say.</p>
        </div>

        <div className="testimonial-slider fade-in-up">
          <button className="slider-arrow prev" onClick={prevSlide}>
            <ChevronLeft size={24} />
          </button>
          
          <div className="testimonial-content">
            <div className="quote-mark">"</div>
            <p className="testimonial-text">{reviews[currentIndex].text}</p>
            <div className="testimonial-rating">
              {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                <Star key={i} size={20} fill="#F28C28" color="#F28C28" />
              ))}
            </div>
            <div className="testimonial-author">
              <img src={reviews[currentIndex].image} alt={reviews[currentIndex].name} className="author-img" />
              <div>
                <h4>{reviews[currentIndex].name}</h4>
                <span>{reviews[currentIndex].location}</span>
              </div>
            </div>
          </div>

          <button className="slider-arrow next" onClick={nextSlide}>
            <ChevronRight size={24} />
          </button>
        </div>
        
        <div className="slider-dots">
          {reviews.map((_, index) => (
            <button 
              key={index} 
              className={`dot ${currentIndex === index ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
