import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import './BeforeAfterSlider.css';

const ImageComparison = ({ beforeImage, afterImage, beforeLabel = "Before", afterLabel = "After" }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const onMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const onMouseUp = () => setIsDragging(false);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('touchend', onMouseUp);
    } else {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);
    };
  }, [isDragging]);

  return (
    <div 
      className="comparison-container"
      ref={containerRef}
      onMouseDown={(e) => { setIsDragging(true); handleMove(e.clientX); }}
      onTouchStart={(e) => { setIsDragging(true); handleMove(e.touches[0].clientX); }}
    >
      {/* After Image (Background) */}
      <div className="comparison-img-wrapper">
        <img src={afterImage} alt="After" className="comparison-img" draggable="false" />
        <div className="comparison-label after-label">{afterLabel}</div>
      </div>

      {/* Before Image (Foreground, clipped) */}
      <div 
        className="comparison-img-wrapper before-wrapper"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img src={beforeImage} alt="Before" className="comparison-img" draggable="false" />
        <div className="comparison-label before-label">{beforeLabel}</div>
      </div>

      {/* Dragger Handle */}
      <div 
        className="comparison-slider"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="slider-button">
          <ArrowLeftRight size={20} color="#charcoal" />
        </div>
      </div>
    </div>
  );
};

const BeforeAfterSlider = () => {
  const [activeTab, setActiveTab] = useState(0);

  const slides = [
    {
      id: 'kitchen',
      label: 'Kitchen',
      before: '/kitchen_before.png',
      after: '/kitchen_after.png'
    },
    {
      id: 'bathroom',
      label: 'Bathroom',
      before: '/bathroom_before.png',
      after: '/bathroom_after.png'
    }
  ];

  return (
    <section id="before-after" className="section">
      <div className="container">
        <div className="section-header text-center mb-md fade-in-up">
          <h2 className="section-title">See the Difference We Make</h2>
          <p className="section-subtitle">Drag the slider to compare real renovation transformations.</p>
        </div>

        <div className="slider-tabs fade-in-up stagger-1">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              className={`tab-btn ${activeTab === index ? 'active' : ''}`}
              onClick={() => setActiveTab(index)}
            >
              {slide.label}
            </button>
          ))}
        </div>

        <div className="slider-content fade-in-up stagger-2">
          {slides.map((slide, index) => (
            <div 
              key={slide.id} 
              className={`slider-pane ${activeTab === index ? 'active' : ''}`}
            >
              <ImageComparison 
                beforeImage={slide.before} 
                afterImage={slide.after} 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
