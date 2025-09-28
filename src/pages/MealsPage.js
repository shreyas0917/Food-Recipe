import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MealsGrid from '../components/MealsGrid';
import LoadingSpinner from '../components/LoadingSpinner';
import { getMeals } from '../lib/meals';
import './MealsPage.css';

function MealsPage() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const mealsData = await getMeals();
        setMeals(mealsData);
      } catch (err) {
        setError('Could not fetch meals. Please try again.');
        console.error('Error fetching meals:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, []);

  // Refresh meals when the page becomes visible (user navigates back)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        const fetchMeals = async () => {
          try {
            const mealsData = await getMeals();
            setMeals(mealsData);
          } catch (err) {
            console.error('Error refreshing meals:', err);
          }
        };
        fetchMeals();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);


  if (loading) {
    return <LoadingSpinner text="Fetching delicious meals..." />;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h2>Oops! Something went wrong</h2>
        <p>{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="retry-button"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <>
      <header className="meals-header">
        <div className="meals-header-content">
          <h1>
            Delicious meals, created{" "}
            <span className="highlight">by you</span>
          </h1>
          <p>
            Choose your favourite recipe and cook it yourself. It is easy and fun!
          </p>
          <div className="cta">
            <Link to="/meals/share">Share Your Favourite Recipe</Link>
          </div>
        </div>
      </header>
      <main className="meals-content">
        <MealsGrid meals={meals} />
      </main>
    </>
  );
}

export default MealsPage;

