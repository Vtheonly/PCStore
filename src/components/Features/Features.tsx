import React from 'react';
import './Features.css';

const Features: React.FC = () => {
  const features = [
    {
      icon: 'fas fa-shipping-fast',
      title: 'Livraison express',
      description: '2–5 jours ouvrés partout en Algérie.',
      color: '#3b82f6'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Paiement sécurisé',
      description: 'Carte, virement, ou espèces à la livraison.',
      color: '#10b981'
    },
    {
      icon: 'fas fa-undo-alt',
      title: 'Retours faciles',
      description: 'Retour sous 7 jours, assistance dédiée.',
      color: '#f59e0b'
    }
  ];

  return (
    <section className="features section">
      <div className="container">
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon" style={{ color: feature.color }}>
                <i className={feature.icon}></i>
              </div>
              <div className="feature-content">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;