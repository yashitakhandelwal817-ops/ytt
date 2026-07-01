import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo-link">
            <img src="/logo.jpeg" alt="Yaashi logo" className="logo-img" />
          </Link>
          <nav className="nav">
            <Link to="/">Home</Link>
            <Link to="/booking">Book Ride</Link>
            <Link to="/dashboard">My Bookings</Link>
            <a href="#contact">Contact Us</a>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
