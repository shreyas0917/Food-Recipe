import React from 'react';
import { Link } from 'react-router-dom';
import MealItem from './MealItem';
import './MealsGrid.css';

function MealsGrid({ meals }) {
  if (!meals || meals.length === 0) {
    return (
      <div className="meals-empty">
        <h3>No meals found</h3>
        <p>
          It looks like there are no meals to display yet. Be the first to share your favorite recipe!
        </p>
        <div className="cta">
          <Link to="/meals/share">Share Your First Recipe</Link>
        </div>
      </div>
    );
  }

  return (
    <ul className="meals">
      {meals.map(meal => (
        <li key={meal.id}>
          <MealItem {...meal} />
        </li>
      ))}
    </ul>
  );
}

export default MealsGrid;

