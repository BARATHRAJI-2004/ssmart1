import { useState } from 'react';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import './CategoryProducts.css';

export default function CategoryProducts({ categoryId, title, products, onAddToCart }) {
  const [quantities, setQuantities] = useState({});

  const handleAdd = (product) => {
    setQuantities(prev => ({ ...prev, [product.id]: 1 }));
    onAddToCart(1);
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
      const newQuantities = { ...quantities };
      delete newQuantities[product.id];
      setQuantities(newQuantities);
      onAddToCart(-1);
    }
  };

  return (
    <section id={categoryId} className="category-products-section">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        
        <div className="products-grid">
          {products.map(product => {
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
