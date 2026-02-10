import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

function LoadingScreen({ isLoading }) {
  const [displayLoading, setDisplayLoading] = useState(isLoading);

  useEffect(() => {
    if (isLoading) {
      setDisplayLoading(true);
    } else {
      // Delay hiding to allow fade-out animation
      const timer = setTimeout(() => {
        setDisplayLoading(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!displayLoading) return null;

  return (
    <div className={`loading-screen ${!isLoading ? 'fade-out' : ''}`}>
      <div className="loading-container">
        {/* Elegant logo with animation */}
        <div className="elegant-logo">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            {/* Outer ring */}
            <circle 
              cx="50" 
              cy="50" 
              r="45" 
              fill="none" 
              stroke="#D4AF37" 
              strokeWidth="1.5"
              opacity="0.5"
            />
            {/* Inner decorative circles */}
            <circle cx="50" cy="50" r="35" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.3" />
            {/* Center dot */}
            <circle cx="50" cy="50" r="4" fill="#D4AF37" />
            {/* Animated arc */}
            <path 
              d="M 50 15 A 35 35 0 0 1 85 50" 
              fill="none" 
              stroke="#D4AF37" 
              strokeWidth="2"
              strokeLinecap="round"
              className="animated-arc"
            />
          </svg>
        </div>

        {/* Loading text */}
        <div className="loading-text">
          <span className="text-elegant">Preparing your experience</span>
        </div>

        {/* Animated dots */}
        <div className="elegant-dots">
          <span className="elegant-dot"></span>
          <span className="elegant-dot"></span>
          <span className="elegant-dot"></span>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
