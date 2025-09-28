import React, { useState, memo } from 'react';
import { Link } from 'react-router-dom';
import './MealItem.css';

const MealItem = memo(function MealItem({ title, slug, image, summary, creator }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Handle different image path formats
  const getImageSrc = () => {
    if (!image) return fallbackImage;
    
    // Handle different image path formats
    if (image.startsWith('http://') || image.startsWith('https://')) {
      return image;
    }
    if (image.startsWith('/images/')) {
      return image;
    }
    if (image.startsWith('images/')) {
      return `/${image}`;
    }
    
    // Default to /images/ path
    const finalSrc = `/images/${image}`;
    return finalSrc;
  };

  // Fallback image for testing - optimized for contain display
  const fallbackImage = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZmE3MjYiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmZjZiNmIiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48Y2lyY2xlIGN4PSIxNTAiIGN5PSIxNTAiIHI9IjEyMCIgZmlsbD0idXJsKCNnKSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiNmZmZmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7wn5GAPC90ZXh0Pjwvc3ZnPg==';

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  const imageSrc = getImageSrc();
  
  return (
    <article className="meal" role="article" aria-labelledby={`meal-title-${slug}`}>
      <header className="meal-header">
        <div className="image-container" role="img" aria-label={`Image of ${title}`}>
          {!imageLoaded && !imageError && (
            <div className="image-placeholder" aria-hidden="true">
              <div className="placeholder-spinner" aria-hidden="true"></div>
              <p>Loading...</p>
            </div>
          )}
          {imageError ? (
            <div className="image-error" role="img" aria-label="Image not available">
              <div className="error-icon" aria-hidden="true">🍽️</div>
              <p>Image not available</p>
              {process.env.NODE_ENV === 'development' && (
                <p style={{fontSize: '0.8rem', color: '#999', marginTop: '0.5rem'}}>Path: {imageSrc}</p>
              )}
            </div>
          ) : (
            <img
              src={imageSrc || fallbackImage}
              alt={`${title} - A delicious meal`}
              onLoad={handleImageLoad}
              onError={handleImageError}
              loading="lazy"
              decoding="async"
              crossOrigin="anonymous"
              className="meal-image"
            />
          )}
        </div>
      </header>
      <div className="meal-content">
        <div className="meal-info">
          <h2 id={`meal-title-${slug}`} className="meal-title">{title}</h2>
          <p className="meal-creator">by {creator}</p>
        </div>
        <p className="meal-summary">{summary}</p>
        <div className="meal-actions">
          <Link 
            to={`/meals/${slug}`}
            className="view-details-btn"
            aria-label={`View details for ${title}`}
          >
            VIEW DETAILS
          </Link>
        </div>
      </div>
    </article>
  );
});

export default MealItem;