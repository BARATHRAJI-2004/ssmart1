import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Main Large Banner */}
          <div className="main-banner">
            <div className="banner-content animate-fade-in">
              <span className="badge">100% Fresh & Organic</span>
              <h2>Farm Fresh Produce<br/>Delivered to You.</h2>
              <p>Experience quality groceries at low prices everyday at SS MART Arani.</p>
              <button className="btn btn-orange">Shop Now</button>
            </div>
            {/* Using a placeholder gradient since we don't have images yet */}
            <div className="banner-bg main-bg"></div>
          </div>

          {/* Side Banners */}
          <div className="side-banners">
            <div className="side-banner top-side">
              <div className="banner-content">
                <h3>Everyday<br/>Staples</h3>
                <p>Up to 20% OFF</p>
                <button className="btn-link">Explore ➔</button>
              </div>
              <div className="banner-bg staples-bg"></div>
            </div>
            <div className="side-banner bottom-side">
              <div className="banner-content">
                <h3>New Arrivals<br/>Toys Collection</h3>
                <p>Starting at ₹99</p>
                <button className="btn-link">Shop Toys ➔</button>
              </div>
              <div className="banner-bg toys-bg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
