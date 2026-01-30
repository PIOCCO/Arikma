import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header animate-fade-in-down">
      <div className="header-container">
        <nav className="header-nav">
          <ul className="nav-left">
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#archive" className="nav-link">Archive</a></li>
            <li><a href="#new" className="nav-link">New</a></li>
          </ul>

          <a href="/" className="logo">ARIKMA</a>

          <ul className="nav-right">
            <li><a href="#shop" className="nav-link">Shop</a></li>
            <li><a href="#help" className="nav-link">Help</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
