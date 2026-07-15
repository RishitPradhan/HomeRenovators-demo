import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    question: 'How much does a renovation cost?',
    answer: 'Costs vary widely depending on the scope, materials, and size of the project. A standard bathroom remodel might start at $20k, while a full kitchen renovation could range from $50k to $100k+. We provide detailed, transparent quotes after our initial consultation.'
  },
  {
    question: 'How long do renovations take?',
    answer: 'Timeline depends on the complexity. Bathrooms typically take 3-4 weeks, kitchens 6-8 weeks, and full home additions or basement finishes can take 3-4 months. We provide a firm schedule before starting.'
  },
  {
    question: 'Do you offer free estimates?',
    answer: 'Yes! We offer a complimentary initial consultation and a free, no-obligation estimate for your renovation project.'
  },
  {
    question: 'Are permits included?',
    answer: 'Yes, we handle the entire permit process. We ensure all architectural drawings, engineering, and city permits are secured before construction begins.'
  },
  {
    question: 'Do you provide warranties?',
    answer: 'Absolutely. We stand behind our craftsmanship with a comprehensive 2-year warranty on all labor, plus the manufacturer warranties on materials and fixtures.'
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section section-bg-light">
      <div className="container">
        <div className="section-header text-center mb-lg fade-in-up">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Everything you need to know about working with us.</p>
        </div>

        <div className="faq-container fade-in-up">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                <h3>{faq.question}</h3>
                <div className="faq-icon">
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </div>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
