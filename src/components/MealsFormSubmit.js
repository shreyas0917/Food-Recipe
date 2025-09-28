import React from 'react';
import './MealsFormSubmit.css';

function MealsFormSubmit({ isSubmitting }) {
  return (
    <button className="submit-button" disabled={isSubmitting}>
      {isSubmitting ? 'Submitting...' : 'Share Meal'}
    </button>
  );
}

export default MealsFormSubmit;
