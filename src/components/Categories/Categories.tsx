import React from 'react';
import './Categories.css';

const Categories: React.FC = () => {
  const categories = [
    {
      title: 'Laptop Collection',
      image: '/img/shop01.png',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Accessories Collection',
      image: '/img/shop03.png',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      title: 'Cameras Collection',
      image: '/img/shop02.png',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    }
  ];

  return (
    <section className="categories section section-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Explorez nos collections</h2>
          <p className="section-subtitle">
            Découvrez nos gammes de produits soigneusement sélectionnés
          </p>
        </div>
        
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <div 
                className="category-background"
                style={{ background: category.gradient }}
              >
                <div className="category-image">
                  <img src={category.image} alt={category.title} />
                </div>
              </div>
              <div className="category-content">
                <h3 className="category-title">{category.title}</h3>
                <a href="#" className="category-link">
                  Découvrir <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;