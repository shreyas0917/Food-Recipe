import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMeal } from '../lib/meals';
import './MealDetailPage.css';

export default function MealDetailPage() {
  const { mealSlug } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const mealData = await getMeal(mealSlug);
        if (!mealData) {
          navigate('/not-found');
          return;
        }
        mealData.instructions = mealData.instructions.replace(/\n/g, '<br/>');
        setMeal(mealData);
      } catch (error) {
        console.error('Error fetching meal:', error);
        navigate('/not-found');
      } finally {
        setLoading(false);
      }
    };

    fetchMeal();
  }, [mealSlug, navigate]);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  // Handle different image path formats
  const getImageSrc = () => {
    if (!meal?.image) return '';
    if (meal.image.startsWith('http')) return meal.image;
    if (meal.image.startsWith('/images/')) return meal.image;
    if (meal.image.startsWith('images/')) return `/${meal.image}`;
    return `/images/${meal.image}`;
  };

  if (loading) {
    return <p className="loading">Loading meal...</p>;
  }

  if (!meal) {
    return <p className="error">Meal not found</p>;
  }

  return (
    <>
      <header className="header">
        <div className="image">
          {!imageLoaded && !imageError && (
            <div className="image-placeholder">
              <div className="placeholder-spinner"></div>
              <p>Loading image...</p>
            </div>
          )}
          {imageError ? (
            <div className="image-error">
              <div className="error-icon">🍽️</div>
              <p>Image not available</p>
            </div>
          ) : (
            <img 
              src={getImageSrc()} 
              alt={meal.title}
              onLoad={handleImageLoad}
              onError={handleImageError}
              loading="lazy"
              style={{
                opacity: imageLoaded ? 1 : 0,
                transition: 'opacity 0.5s ease'
              }}
            />
          )}
        </div>
        <div className="headerText">
          <h1>{meal.title}</h1>
          <p className="creator">
            by <a href={`mailto:${meal.creator_email}`}>{meal.creator}</a>
          </p>
          <p className="summary">{meal.summary}</p>
        </div>
      </header>
      <main>
        <p
          className="instructions"
          dangerouslySetInnerHTML={{
            __html: meal.instructions,
          }}
        ></p>
      </main>
    </>
  );
}