import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        
        {/* Brand & About */}
        <div className="footer-section">
          <h4>ABOUT SHOPPING ZONE</h4>
          <p>
            Your one-stop destination for premium custom visiting cards, 
            corporate IDs, and luxury print designs. High quality at affordable prices.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>QUICK LINKS</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop All Cards</Link></li>
            <li><Link to="/category">Categories</Link></li>
            <li><Link to="/cart">My Cart</Link></li>
          </ul>
        </div>

        {/* Help & Policies */}
        <div className="footer-section">
          <h4>HELP & POLICIES</h4>
          <ul>
            <li><a href="#payments">Payments</a></li>
            <li><a href="#shipping">Free Shipping Info</a></li>
            <li><a href="#exchange">Easy Exchange Policy</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>MAIL US / CONTACT</h4>
          <p>
            Shopping Zone Print Pvt Ltd,<br />
            Main Road, Tamil Nadu, India.<br />
            Email: support@shoppingzone.com<br />
            Phone: +91 98765 43210
          </p>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-bottom">
        <div className="footer-badges">
          <span>✓ Free Shipping</span>
          <span>✓ Easy Exchange Available</span>
          <span>✓ 200/- Advance Only</span>
        </div>
        <div>
          © {new Date().getFullYear()} Shopping Zone. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

