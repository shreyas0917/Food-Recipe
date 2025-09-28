import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner({ size = 'medium', text = 'Loading...' }) {
  return (
    <div className={`loading-spinner ${size}`} role="status" aria-label={text}>
      <div className="spinner"></div>
      <p className="loading-text">{text}</p>
    </div>
  );
}

export default LoadingSpinner;


