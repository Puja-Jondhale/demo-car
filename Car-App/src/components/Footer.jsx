import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section">
          <h2>🚗 CarApp</h2>
          <p>
            Your trusted platform to explore the best cars, compare models,
            and get premium automotive services.
          </p>
        </div>

        {/* Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Cars</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">About Us</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-section">
          <h3>Car Categories</h3>
          <ul>
            <li><a href="#">SUV</a></li>
            <li><a href="#">Sedan</a></li>
            <li><a href="#">Electric</a></li>
            <li><a href="#">Luxury</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@carapp.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 CarApp. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;