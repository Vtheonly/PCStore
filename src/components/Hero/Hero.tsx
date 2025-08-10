import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Tech 2025. Des deals qui <span className="highlight">réveillent</span>.
            </h1>
            <p className="hero-subtitle">
              Découvrez les nouveautés et les meilleures offres sur laptops, 
              smartphones, accessoires et plus.
            </p>
            <div className="hero-actions">
              <a href="#products" className="btn btn-primary">
                <i className="fas fa-store"></i>
                Explorer la boutique
              </a>
              <a href="#deals" className="btn btn-secondary">
                <i className="fas fa-fire"></i>
                Voir les promos
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Produits</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Marques</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image">
              <div className="floating-card card-1">
                <i className="fas fa-laptop"></i>
                <span>Laptops</span>
              </div>
              <div className="floating-card card-2">
                <i className="fas fa-mobile-alt"></i>
                <span>Phones</span>
              </div>
              <div className="floating-card card-3">
                <i className="fas fa-headphones"></i>
                <span>Audio</span>
              </div>
              <div className="hero-circle"></div>
            </div>
          </div>
        </div>
        
        {/* Brand Strip */}
        <div className="brand-strip">
          <div className="brand-item">
            <i className="fab fa-apple"></i>
          </div>
          <div className="brand-item">
            <i className="fab fa-windows"></i>
          </div>
          <div className="brand-item">
            <i className="fab fa-android"></i>
          </div>
          <div className="brand-item">
            <i className="fab fa-amazon"></i>
          </div>
          <div className="brand-item">
            <i className="fab fa-google"></i>
          </div>
          <div className="brand-item">
            <i className="fab fa-microsoft"></i>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;