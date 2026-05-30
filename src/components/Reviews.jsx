import { Star } from 'lucide-react';
import './Reviews.css';

export default function Reviews() {
  return (
    <section className="reviews-section">
      <div className="container">
        <div className="reviews-layout">
          <div className="reviews-summary">
            <h2>Our Customers Love Us!</h2>
            <div className="google-rating">
              <span className="score">4.3</span>
              <div className="stars">
                <Star size={24} fill="#facc15" color="#facc15" />
                <Star size={24} fill="#facc15" color="#facc15" />
                <Star size={24} fill="#facc15" color="#facc15" />
                <Star size={24} fill="#facc15" color="#facc15" />
                <Star size={24} fill="#e5e7eb" color="#e5e7eb" />
              </div>
              <span className="count">(99 Reviews on Google)</span>
            </div>
            <a href="#" className="btn btn-outline" style={{marginTop: '1rem'}}>Rate and review on Google</a>
          </div>

          <div className="reviews-grid">
            <div className="review-card">
              <div className="stars">
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#facc15" color="#facc15" />
              </div>
              <p className="review-text">"The products in this store are of very good quality and the prices are low."</p>
              <span className="reviewer">- Local Guide</span>
            </div>
            
            <div className="review-card">
              <div className="stars">
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#e5e7eb" color="#e5e7eb" />
              </div>
              <p className="review-text">"Good shop with reasonable price and good ambience."</p>
              <span className="reviewer">- Customer</span>
            </div>
            
            <div className="review-card">
              <div className="stars">
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#facc15" color="#facc15" />
                <Star size={16} fill="#facc15" color="#facc15" />
              </div>
              <p className="review-text">"Amazing toys collection, a complete family store in Arani."</p>
              <span className="reviewer">- Customer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
