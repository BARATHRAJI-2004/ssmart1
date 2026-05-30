import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ProductCarousel from './components/ProductCarousel';
import CategoryProducts from './components/CategoryProducts';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import { categoryData } from './data/mockData';
import './index.css';

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (amount) => {
    setCartCount(prev => prev + amount);
  };

  return (
    <div className="app-container">
      <Navbar cartCount={cartCount} />
      
      <main className="main-content">
        <Hero />
        <Categories />
        <ProductCarousel onAddToCart={handleAddToCart} title="Trending Offers" />
        
        {/* Category Sections */}
        <CategoryProducts 
          categoryId="fresh" 
          title="Fresh Produce" 
          products={categoryData.fresh} 
          onAddToCart={handleAddToCart} 
        />
        <CategoryProducts 
          categoryId="dairy" 
          title="Dairy & Bakery" 
          products={categoryData.dairy} 
          onAddToCart={handleAddToCart} 
        />
        <CategoryProducts 
          categoryId="staples" 
          title="Everyday Staples" 
          products={categoryData.staples} 
          onAddToCart={handleAddToCart} 
        />
        <CategoryProducts 
          categoryId="snacks" 
          title="Snacks & Beverages" 
          products={categoryData.snacks} 
          onAddToCart={handleAddToCart} 
        />
        <CategoryProducts 
          categoryId="toys" 
          title="Toys Collection" 
          products={categoryData.toys} 
          onAddToCart={handleAddToCart} 
        />
        <CategoryProducts 
          categoryId="household" 
          title="Household Essentials" 
          products={categoryData.household} 
          onAddToCart={handleAddToCart} 
        />

        <Reviews />
      </main>

      <Footer />
    </div>
  );
}

export default App;
