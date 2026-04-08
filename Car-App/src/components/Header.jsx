import React, { useState } from "react";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="header">
        {/* Logo */}
        <div className="logo">
          <img src="/logo.png" alt="CarApp Logo" />
        </div>

        {/* Desktop Menu */}
        <nav className="nav desktop-nav">
          <a href="#">Home</a>
          <a href="#">Cars</a>
          <a href="#">Services</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>

        {/* Right Side */}
        <div className="actions">
          <button className="btn desktop-btn">Login</button>

          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <nav className="nav-mobile">
          <a href="#" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#" onClick={() => setMenuOpen(false)}>Cars</a>
          <a href="#" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#" onClick={() => setMenuOpen(false)}>Contact</a>
          <button className="btn mobile-btn">Login</button>
        </nav>
      </div>

      {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)}></div>}
    </>
  );
}

export default Header;