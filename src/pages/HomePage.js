import React from 'react';
import { Link } from 'react-router-dom';
import ImageSlideshow from '../components/ImageSlideshow';
import './HomePage.css';

function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <div className="slideshow-container">
            <div className="slideshow">
              <ImageSlideshow />
            </div>
          </div>
          <div className="hero-text">
            <div className="hero">
              <h1>NextLevel Food for NextLevel Foodies</h1>
              <p>Taste & share food from all over the world.</p>
            </div>
            <div className="cta">
              <Link to="/community">Join the Community</Link>
              <Link to="/meals">Explore Meals</Link>
            </div>
          </div>
        </div>
      </section>
      
      <main className="content-sections">
        <section className="section">
          <h2>How it works</h2>
          <p>
            NextLevel Food is a platform for foodies to share their favorite
            recipes with the world. It's a place to discover new dishes, and to
            connect with other food lovers.
          </p>
          <p>
            NextLevel Food is a place to discover new dishes, and to connect
            with other food lovers.
          </p>
        </section>

        <section className="section">
          <h2>Why NextLevel Food?</h2>
          <p>
            NextLevel Food is a platform for foodies to share their favorite
            recipes with the world. It's a place to discover new dishes, and to
            connect with other food lovers.
          </p>
          <p>
            NextLevel Food is a place to discover new dishes, and to connect
            with other food lovers.
          </p>
        </section>
      </main>
    </>
  );
}

export default HomePage;

