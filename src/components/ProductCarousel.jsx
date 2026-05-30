import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Plus, Minus } from 'lucide-react';
import './ProductCarousel.css';

const PRODUCTS = [
  { id: 101, name: 'Fresh Red Apple - 1kg', price: 140, originalPrice: 180, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?auto=format&fit=crop&q=80&w=300', tag: '22% OFF' },
  { id: 102, name: 'Aashirvaad Atta - 5kg', price: 215, originalPrice: 240, image: 'https://m.media-amazon.com/images/I/71Y19u+iBVL._AC_UL480_FMwebp_QL65_.jpg', tag: 'Staples' },
  { id: 103, name: 'Amul Taaza Milk - 1L', price: 72, originalPrice: 72, image: 'https://m.media-amazon.com/images/I/51j1-d8H1jL._AC_UL480_FMwebp_QL65_.jpg', tag: 'Dairy' },
  { id: 104, name: 'Hot Wheels Die-Cast Car', price: 149, originalPrice: 149, image: 'https://m.media-amazon.com/images/I/71OQ1e1-e1L._AC_UL480_FMwebp_QL65_.jpg', tag: 'Toys' },
  { id: 105, name: 'Fresh Onion - 1kg', price: 35, originalPrice: 45, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=300', tag: 'Fresh' },
  { id: 106, name: 'Tata Salt - 1kg', price: 25, originalPrice: 28, image: 'https://m.media-amazon.com/images/I/61kMnt+k8yL._AC_UL480_FMwebp_QL65_.jpg', tag: 'Staples' },
];

export default function ProductCarousel({ onAddToCart, title }) {
  const carouselRef = useRef(null);
  // Track quantities locally per product
  const [quantities, setQuantities] = useState({});

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleAdd = (product) => {
    setQuantities(prev => ({ ...prev, [product.id]: 1 }));
    onAddToCart(1); // Increment global cart
  };

  const handleIncrement = (product) => {
    setQuantities(prev => ({ ...prev, [product.id]: prev[product.id] + 1 }));
    onAddToCart(1);
  };

  const handleDecrement = (product) => {
    if (quantities[product.id] > 1) {
      setQuantities(prev => ({ ...prev, [product.id]: prev[product.id] - 1 }));
      onAddToCart(-1);
    } else {
      // Remove entirely
      const newQuantities = { ...quantities };
      delete newQuantities[product.id];
      setQuantities(newQuantities);
      onAddToCart(-1);
    }
  };

  return (
    <section className="product-carousel-section">
      <div className="container">
        <div className="carousel-header">
          <h2 className="section-title">{title || "Trending Offers"}</h2>
          <div className="carousel-controls">
            <button className="nav-btn" onClick={() => scroll('left')}><ChevronLeft size={24} /></button>
            <button className="nav-btn" onClick={() => scroll('right')}><ChevronRight size={24} /></button>
          </div>
        </div>

        <div className="carousel-container" ref={carouselRef}>
          {PRODUCTS.map(product => {
            const qty = quantities[product.id] || 0;
            
            return (
              <div className="product-card" key={product.id}>
                <div className="product-image-wrapper">
                  {product.tag && <span className="product-tag">{product.tag}</span>}
                  <img src={product.image} alt={product.name} className="product-img" />
                </div>
                
                <div className="product-details">
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-pricing">
                    <span className="current-price">₹{product.price}</span>
                    {product.originalPrice > product.price && (
                      <span className="original-price">₹{product.originalPrice}</span>
                    )}
                  </div>
                  
                  {qty === 0 ? (
                    <button className="add-to-cart-btn" onClick={() => handleAdd(product)}>
                      Add to Cart <ShoppingCart size={16} />
                    </button>
                  ) : (
                    <div className="qty-controls">
                      <button onClick={() => handleDecrement(product)} className="qty-btn"><Minus size={16} /></button>
                      <span className="qty-display">{qty}</span>
                      <button onClick={() => handleIncrement(product)} className="qty-btn"><Plus size={16} /></button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
