import { MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="footer-logo">SS MART</h2>
            <p className="footer-tagline">Quality Products, Low Prices.</p>
            <div className="social-links">
              <a href="https://www.instagram.com/ssmart_arni" target="_blank" rel="noreferrer" className="social-link">
                @ssmart_arni
              </a>
            </div>
          </div>
          
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Offers</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <div className="contact-item">
              <MapPin size={20} className="icon" />
              <p>80, Sathyamoorthy Rd,<br/>Arani Palayam, Arani,<br/>Tamil Nadu 632301</p>
            </div>
            <div className="contact-item">
              <Phone size={20} className="icon" />
              <p>+91 98765 43210</p>
            </div>
            <div className="contact-item">
              <Mail size={20} className="icon" />
              <p>support@ssmart.in</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} SS MART Arani. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
