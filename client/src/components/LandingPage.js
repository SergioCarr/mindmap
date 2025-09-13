import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Visualize your thoughts effortlessly!</h1>
          <p>Create and share mind maps easily.</p>
          <div className="hero-buttons">
            <Link to="/create" className="btn-primary">Get started</Link>
            <button className="btn-primary">Request demo</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="mindmap-icon"></div>
        </div>
      </section>
      
      <section className="stats">
        <div className="stat-card">
          <div className="stat-number">500K+</div>
          <div className="stat-label">Active users</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">1M+</div>
          <div className="stat-label">Maps created</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">3M+</div>
          <div className="stat-label">Ideas connected</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">Demo</div>
          <div className="stat-label">Try free</div>
        </div>
      </section>
      
      <footer className="footer">
        <div className="footer-section">
          <h3>User Tools</h3>
          <p>Your go-to platform for visualizing thoughts and ideas.</p>
          <div style={{ marginTop: '1rem' }}>
            <input 
              type="email" 
              placeholder="Enter your email address"
              style={{ padding: '0.5rem', marginRight: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            <button className="btn-primary" style={{ padding: '0.5rem 1rem' }}>Subscribe</button>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Start Now</h3>
          <ul>
            <li><a href="#setup">Set up your account</a></li>
            <li><a href="#link">Link your accounts</a></li>
            <li><a href="#messages">Messages</a></li>
            <li><a href="#upload">Upload your maps</a></li>
            <li><a href="#enhance">Enhance your experience</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li><a href="#help">Help Center</a></li>
            <li><a href="#support">Support Team</a></li>
            <li><a href="#guides">User Guides</a></li>
            <li><a href="#contact">Get in touch</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Legal</h3>
          <ul>
            <li><a href="#agreement">User Agreement</a></li>
            <li><a href="#privacy">Data Privacy</a></li>
          </ul>
          
          <h3 style={{ marginTop: '1rem' }}>Connect with us</h3>
          <div className="social-icons">
            <div className="social-icon">📷</div>
            <div className="social-icon">f</div>
            <div className="social-icon">🐦</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
