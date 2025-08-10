import React, { useState, useEffect } from 'react';
import './HotDeal.css';

const HotDeal: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hot-deal section section-alt">
      <div className="container">
        <div className="hot-deal-content">
          <div className="deal-info">
            <div className="deal-badge">
              <i className="fas fa-fire"></i>
              OFFRE LIMITÉE
            </div>
            <h2 className="deal-title">
              Promo de la semaine
            </h2>
            <p className="deal-subtitle">
              Nouvelle collection jusqu'à <span className="highlight">50% de réduction</span>
            </p>
            
            <div className="countdown">
              <div className="countdown-item">
                <span className="countdown-number">{timeLeft.days.toString().padStart(2, '0')}</span>
                <span className="countdown-label">Jours</span>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <span className="countdown-number">{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span className="countdown-label">Heures</span>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <span className="countdown-number">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span className="countdown-label">Minutes</span>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <span className="countdown-number">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                <span className="countdown-label">Secondes</span>
              </div>
            </div>

            <a href="#" className="btn btn-primary deal-btn">
              <i className="fas fa-shopping-bag"></i>
              Profiter maintenant
            </a>
          </div>

          <div className="deal-visual">
            <div className="deal-product">
              <div className="product-circle"></div>
              <div className="floating-discount">
                <span className="discount-text">-50%</span>
              </div>
              <div className="floating-price">
                <span className="price-text">À partir de 99 DA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotDeal;