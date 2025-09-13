import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <Link to="/" className="logo">
        <span className="logo-icon">💡</span>
        MindMapBuilder
      </Link>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/create">Create Mind Map</Link>
        <a href="#templates">Templates</a>
        <a href="#tutorials">Tutorials</a>
        <a href="#about">About Us</a>
      </nav>
      <button className="login-btn">Log In</button>
    </header>
  );
};

export default Header;
