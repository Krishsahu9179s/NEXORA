// src/components/Navbar/Navbar.jsx
import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="brand-logo">NEXORA</div>
        <ul className="navbar-links">
    <li><a href="#home">Home</a></li>
    <li><a href="#features">Features</a></li>
    <li><a href="#gallery">Gallery</a></li>
    <li><a href="#contact">Contact</a></li>
</ul>
        <div className="navbar-cta">
          <a href="#cta">
    <button className="nav-btn-primary">
        Get Started
    </button>
</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
