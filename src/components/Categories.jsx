import './Categories.css';
import { Apple, Milk, Wheat, Cookie, Gamepad2, Sparkles } from 'lucide-react';

const CATEGORIES = [
  { id: 1, name: 'Fresh Produce', icon: Apple, color: '#dcfce7', iconColor: '#16a34a' },
  { id: 2, name: 'Dairy & Bakery', icon: Milk, color: '#fef08a', iconColor: '#ca8a04' },
  { id: 3, name: 'Staples', icon: Wheat, color: '#ffedd5', iconColor: '#ea580c' },
  { id: 4, name: 'Snacks', icon: Cookie, color: '#e0e7ff', iconColor: '#4f46e5' },
  { id: 5, name: 'Toys', icon: Gamepad2, color: '#fae8ff', iconColor: '#c026d3' },
  { id: 6, name: 'Household', icon: Sparkles, color: '#ccfbf1', iconColor: '#0d9488' },
];

export default function Categories() {
  return (
    <section className="categories-section">
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        
        <div className="category-grid">
          {CATEGORIES.map(category => {
            const Icon = category.icon;
            return (
              <a href={`#${category.name.toLowerCase()}`} key={category.id} className="category-card">
                <div 
                  className="category-icon-wrapper" 
                  style={{ backgroundColor: category.color, color: category.iconColor }}
                >
                  <Icon size={40} strokeWidth={1.5} />
                </div>
                <h3 className="category-name">{category.name}</h3>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
