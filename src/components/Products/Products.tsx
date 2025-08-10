import React, { useState } from 'react';
import './Products.css';

const Products: React.FC = () => {
  const [activeTab, setActiveTab] = useState('laptops');

  const products = [
    {
      id: 1,
      name: 'MacBook Pro 14" M3',
      category: 'Laptops',
      price: 280000,
      oldPrice: 320000,
      image: '/img/product01.png',
      rating: 5,
      isNew: true,
      discount: 12
    },
    {
      id: 2,
      name: 'iPhone 15 Pro Max',
      category: 'Smartphones',
      price: 180000,
      oldPrice: 200000,
      image: '/img/product02.png',
      rating: 5,
      isNew: true,
      discount: 10
    },
    {
      id: 3,
      name: 'Sony Alpha A7 IV',
      category: 'Cameras',
      price: 350000,
      oldPrice: 380000,
      image: '/img/product03.png',
      rating: 4,
      discount: 8
    },
    {
      id: 4,
      name: 'AirPods Pro 2',
      category: 'Accessories',
      price: 45000,
      oldPrice: 50000,
      image: '/img/product04.png',
      rating: 5,
      isNew: true,
      discount: 10
    }
  ];

  const tabs = [
    { id: 'laptops', label: 'Laptops', icon: 'fas fa-laptop' },
    { id: 'smartphones', label: 'Smartphones', icon: 'fas fa-mobile-alt' },
    { id: 'cameras', label: 'Cameras', icon: 'fas fa-camera' },
    { id: 'accessories', label: 'Accessoires', icon: 'fas fa-headphones' }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < rating ? 'active' : ''}`}
      ></i>
    ));
  };

  return (
    <section className="products section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Nouveaux produits</h2>
          <div className="product-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <i className={tab.icon}></i>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <div className="product-labels">
                  {product.discount && (
                    <span className="label discount">-{product.discount}%</span>
                  )}
                  {product.isNew && (
                    <span className="label new">NOUVEAU</span>
                  )}
                </div>
                <div className="product-actions">
                  <button className="action-btn" title="Ajouter aux favoris">
                    <i className="fas fa-heart"></i>
                  </button>
                  <button className="action-btn" title="Aperçu rapide">
                    <i className="fas fa-eye"></i>
                  </button>
                  <button className="action-btn" title="Comparer">
                    <i className="fas fa-exchange-alt"></i>
                  </button>
                </div>
              </div>
              
              <div className="product-info">
                <p className="product-category">{product.category}</p>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  {renderStars(product.rating)}
                </div>
                <div className="product-price">
                  <span className="current-price">{product.price.toLocaleString()} DA</span>
                  {product.oldPrice && (
                    <span className="old-price">{product.oldPrice.toLocaleString()} DA</span>
                  )}
                </div>
              </div>
              
              <button className="add-to-cart-btn">
                <i className="fas fa-shopping-cart"></i>
                Ajouter au panier
              </button>
            </div>
          ))}
        </div>

        <div className="products-footer">
          <a href="#" className="btn btn-outline">
            Voir tous les produits
            <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;