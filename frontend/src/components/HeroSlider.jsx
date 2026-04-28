import React, { useRef, useState } from 'react';
import main1 from '../assets/images/main1.webp';
import main2 from '../assets/images/main2.webp';

const HeroSlider = () => {
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);

  const handleStart = (e) => {
    setIsDown(true);
    const clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    setStartX(clientX);
  };

  const handleEnd = () => {
    if (!isDown) return;
    setIsDown(false);

    // If dragged left (positive dragOffset)
    if (dragOffset > 50 && currentIndex < 1) {
      setCurrentIndex(1);
    }
    // If dragged right (negative dragOffset)
    else if (dragOffset < -50 && currentIndex > 0) {
      setCurrentIndex(0);
    }

    // Reset offset
    setDragOffset(0);
  };

  const handleMove = (e) => {
    if (!isDown) return;
    e.preventDefault(); // Prevent default text selection or scrolling
    const clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    const diff = startX - clientX;

    // Apply some resistance at the edges
    if ((currentIndex === 0 && diff < 0) || (currentIndex === 1 && diff > 0)) {
      setDragOffset(diff * 0.2); 
    } else {
      setDragOffset(diff);
      
      // Instantly change image if dragged more than 100px without needing to release
      if (diff > 100 && currentIndex < 1) {
        setCurrentIndex(1);
        setIsDown(false);
        setDragOffset(0);
      } else if (diff < -100 && currentIndex > 0) {
        setCurrentIndex(0);
        setIsDown(false);
        setDragOffset(0);
      }
    }
  };

  return (
    <div
      onMouseDown={handleStart}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onMouseMove={handleMove}
      onTouchStart={handleStart}
      onTouchEnd={handleEnd}
      onTouchMove={handleMove}
      className={`relative w-full overflow-hidden flex ${
        isDown ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      <div
        className={`flex w-full ${!isDown ? 'transition-transform duration-500 ease-out' : ''}`}
        style={{
          transform: `translateX(calc(-${currentIndex * 100}% - ${dragOffset}px))`,
        }}
      >
        <div className="w-full min-w-full flex-shrink-0">
          <img
            src={main1}
            alt="Hero 1"
            className="w-full h-[60vh] md:h-[80vh] object-cover pointer-events-none select-none"
            draggable="false"
          />
        </div>
        <div className="w-full min-w-full flex-shrink-0">
          <img
            src={main2}
            alt="Hero 2"
            className="w-full h-[60vh] md:h-[80vh] object-cover pointer-events-none select-none"
            draggable="false"
          />
        </div>
      </div>
      
      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {[0, 1].map((index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`rounded-full transition-all duration-300 ${
              currentIndex === index 
                ? 'w-4 h-1.5 bg-white' 
                : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
