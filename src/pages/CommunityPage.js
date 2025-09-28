import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMeals } from '../lib/meals';
import './CommunityPage.css';

function CommunityPage() {
  const [stats, setStats] = useState({
    totalRecipes: 0,
    totalChefs: 0,
    totalViews: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const meals = await getMeals();
        const uniqueChefs = new Set(meals.map(meal => meal.creator)).size;
        setStats({
          totalRecipes: meals.length,
          totalChefs: uniqueChefs,
          totalViews: meals.length * 150 // Simulated view count
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <>
      <header className="header">
        <h1>
          One shared passion: <span className="highlight">Food</span>
        </h1>
        <p>Join our community and share your favorite recipes!</p>
      </header>
      <main className="main">
        <section className="stats-section">
          <h2>Community Stats</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{loading ? '...' : stats.totalRecipes}</div>
              <div className="stat-label">Recipes Shared</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{loading ? '...' : stats.totalChefs}</div>
              <div className="stat-label">Active Chefs</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{loading ? '...' : stats.totalViews.toLocaleString()}</div>
              <div className="stat-label">Recipe Views</div>
            </div>
          </div>
        </section>

        <section className="perks-section">
          <h2>Community Perks</h2>
          <ul className="perks">
            <li>
              <div className="feature-icon">🍽️</div>
              <h3>Share & Discover</h3>
              <p>Share your favorite recipes and discover amazing dishes from our community</p>
            </li>
            <li>
              <div className="feature-icon">👥</div>
              <h3>Connect & Learn</h3>
              <p>Find new friends and like-minded people who share your passion for cooking</p>
            </li>
            <li>
              <div className="feature-icon">🎉</div>
              <h3>Events & Challenges</h3>
              <p>Participate in exclusive cooking events and monthly recipe challenges</p>
            </li>
          </ul>
        </section>

        <section className="cta-section">
          <h2>Ready to Join?</h2>
          <p>Start sharing your culinary creations today!</p>
          <div className="cta-buttons">
            <Link to="/meals/share" className="btn-primary">Share Your Recipe</Link>
            <Link to="/meals" className="btn-secondary">Browse Recipes</Link>
          </div>
        </section>
      </main>
    </>
  );
}

export default CommunityPage;
