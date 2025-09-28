import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainHeader from './components/MainHeader';
import HomePage from './pages/HomePage';
import MealsPage from './pages/MealsPage';
import MealDetailPage from './pages/MealDetailPage';
import ShareMealPage from './pages/ShareMealPage';
import CommunityPage from './pages/CommunityPage';
import NotFoundPage from './pages/NotFoundPage';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="App">
          <a href="#main-content" className="skip-link">Skip to main content</a>
          <MainHeader />
          <main id="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/meals" element={<MealsPage />} />
              <Route path="/meals/:mealSlug" element={<MealDetailPage />} />
              <Route path="/meals/share" element={<ShareMealPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;

