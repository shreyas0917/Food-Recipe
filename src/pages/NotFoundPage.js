import React from 'react';
import { Link } from 'react-router-dom';
import './NotFoundPage.css';

function NotFoundPage() {
  return (
    <div className="not-found">
      <div className="not-found-content">
        <div className="error-code">404</div>
        <h1>Page Not Found</h1>
        <p>Sorry, the page you're looking for doesn't exist.</p>
        <div className="not-found-actions">
          <Link to="/" className="btn-primary">Go Home</Link>
          <Link to="/meals" className="btn-secondary">Browse Meals</Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;


