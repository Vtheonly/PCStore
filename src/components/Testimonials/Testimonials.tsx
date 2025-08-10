import React from 'react';
import './Testimonials.css';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      text: "Interface clean, sidebar rapide, expérience fluide. Bravo !",
      author: "Imane",
      rating: 5,
      avatar: "I"
    },
    {
      id: 2,
      text: "Design 2025 comme demandé. Les cartes produits sont magnifiques.",
      author: "Yacine",
      rating: 5,
      avatar: "Y"
    },
    {
      id: 3,
      text: "Promos mises en avant, navigation au top.",
      author: "Sara",
      rating: 5,
      avatar: "S"
    }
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
    <section className="testimonials section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Ils parlent de nous</h2>
          <p className="section-subtitle">
            Découvrez ce que nos clients pensent de leur expérience d'achat
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-content">
                <div className="quote-icon">
                  <i className="fas fa-quote-left"></i>
                </div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-rating">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {testimonial.avatar}
                </div>
                <div className="author-info">
                  <h4 className="author-name">{testimonial.author}</h4>
                  <p className="author-title">Client vérifié</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonials-stats">
          <div className="stat-item">
            <div className="stat-number">4.9</div>
            <div className="stat-label">Note moyenne</div>
            <div className="stat-stars">
              {renderStars(5)}
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-number">1,200+</div>
            <div className="stat-label">Avis clients</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">98%</div>
            <div className="stat-label">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;