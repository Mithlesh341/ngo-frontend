import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="logo-group">
          <a href='#home'><img
            className="logo2"
            src="https://bastikipathshala.org/wp-content/uploads/2024/02/Basti_Ki_Pathshala-_Official_Logo-removebg-preview.png"
            alt="Basti Ki Pathshala Logo"
          /></a>
          <h1 className="logo">Basti ki Pathshala</h1>
        </div>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <nav className={`navbar ${menuOpen ? 'active' : ''}`}>
          <ul className="nav-links">
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About Us</a></li>
            <li><a href="#volunteer" onClick={() => setMenuOpen(false)}>Volunteer Form</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
