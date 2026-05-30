import { ShoppingCart, Search, Menu, MapPin, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import './Navbar.css';

export default function Navbar({ cartCount }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="navbar-wrapper">
      {/* Top Banner */}
      <div className="top-banner">
        <div className="container banner-content">
          <div className="location">
            <MapPin size={16} />
            <span>Delivering to: <strong>Arani, 632301</strong></span>
          </div>
          <div className="banner-links">
            <a href="#">Offers</a>
            <a href="#">Customer Service</a>
            <a href="#">Track Order</a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="main-nav">
        <div className="container nav-content">
          <div className="logo-section">
            <div className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <Menu size={24} />
            </div>
            <div className="logo">
              <span className="logo-text">SS MART</span>
            </div>
          </div>

          <div className="search-bar-wrapper">
            <div className="search-input-container">
              <input type="text" placeholder="Search for groceries, toys, and more..." className="search-input" />
              <button className="search-btn">
                <Search size={20} />
              </button>
            </div>
          </div>

          <div className="nav-actions">
            <button className="nav-action-btn login-btn">
              Login / Sign Up
            </button>
            <div className="cart-wrapper">
              <button className="nav-action-btn cart-btn">
                <ShoppingCart size={24} />
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </button>
              <div className="cart-total">
                <span className="cart-label">My Cart</span>
                <span className="cart-amount">₹0.00</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Category Bottom Nav (Desktop) */}
      <div className="category-nav">
        <div className="container cat-content">
          <div className="all-cat-wrapper">
            <button className="all-cat-btn">
              <Menu size={20} /> All Categories <ChevronDown size={16} />
            </button>
            <div className="cat-dropdown">
              <a href="#fresh">Fresh Produce</a>
              <a href="#dairy">Dairy & Bakery</a>
              <a href="#staples">Staples</a>
              <a href="#snacks">Snacks & Beverages</a>
              <a href="#toys">Toys Collection</a>
              <a href="#household">Household Essentials</a>
              <a href="#personal">Personal Care</a>
              <a href="#baby">Baby Care</a>
            </div>
          </div>
          
          <div className="cat-links">
            <a href="#fresh" className="active">Fresh Produce</a>
            <a href="#dairy">Dairy & Bakery</a>
            <a href="#staples">Staples</a>
            <a href="#snacks">Snacks & Beverages</a>
            <a href="#toys">Toys Collection <span className="badge-new">New</span></a>
            <a href="#household">Household</a>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="mobile-menu" onClick={e => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <h3>SS MART</h3>
              <button onClick={() => setIsMobileMenuOpen(false)}>✕</button>
            </div>
            <div className="mobile-menu-content">
               <a href="#fresh">Fresh Produce</a>
               <a href="#dairy">Dairy & Bakery</a>
               <a href="#staples">Staples</a>
               <a href="#snacks">Snacks & Beverages</a>
               <a href="#toys">Toys Collection</a>
               <a href="#household">Household</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
