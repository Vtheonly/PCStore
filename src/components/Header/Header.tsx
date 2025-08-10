import React, { useState } from 'react';
import './Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartItems] = useState(3);
  const [wishlistItems] = useState(2);

  return (
    <header className="header">
      {/* Top Header */}
      <div className="top-header">
        <div className="container">
          <div className="top-header-content">
            <div className="contact-info">
              <span><i className="fas fa-phone"></i> +213-95-51-84</span>
              <span><i className="fas fa-envelope"></i> contact@jamaldz.com</span>
            </div>
            <div className="header-links">
              <span><i className="fas fa-coins"></i> DZD</span>
              <span><i className="fas fa-user"></i> Mon Compte</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <div className="container">
          <div className="header-content">
            {/* Logo */}
            <div className="logo">
              <h1>JAMALDZ</h1>
            </div>

            {/* Search Bar */}
            <div className="search-bar">
              <select className="category-select">
                <option>Toutes catégories</option>
                <option>Laptops</option>
                <option>Smartphones</option>
                <option>Accessoires</option>
              </select>
              <input 
                type="text" 
                placeholder="Rechercher des produits..."
                className="search-input"
              />
              <button className="search-btn">
                <i className="fas fa-search"></i>
              </button>
            </div>

            {/* Header Actions */}
            <div className="header-actions">
              <div className="action-item">
                <i className="fas fa-heart"></i>
                <span>Favoris</span>
                {wishlistItems > 0 && <span className="badge">{wishlistItems}</span>}
              </div>
              <div className="action-item cart">
                <i className="fas fa-shopping-cart"></i>
                <span>Panier</span>
                {cartItems > 0 && <span className="badge">{cartItems}</span>}
              </div>
              <button 
                className="menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <i className="fas fa-bars"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`navigation ${isMenuOpen ? 'open' : ''}`}>
        <div className="container">
          <ul className="nav-menu">
            <li><a href="#home"><i className="fas fa-home"></i> Accueil</a></li>
            <li><a href="#deals"><i className="fas fa-bolt"></i> Bonnes affaires</a></li>
            <li><a href="#categories"><i className="fas fa-th-large"></i> Catégories</a></li>
            <li><a href="#laptops"><i className="fas fa-laptop"></i> Ordinateurs</a></li>
            <li><a href="#phones"><i className="fas fa-mobile-alt"></i> Smartphones</a></li>
            <li><a href="#cameras"><i className="fas fa-camera"></i> Appareils photo</a></li>
            <li><a href="#accessories"><i className="fas fa-headphones"></i> Accessoires</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;