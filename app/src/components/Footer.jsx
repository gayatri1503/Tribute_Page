import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Lokmanya Bal Gangadhar Tilak</h3>
            <p>"स्वराज्य हा माझा जन्मसिद्ध हक्क आहे आणि तो मी मिळवणारच"</p>
            <p>"Swaraj is my birthright and I shall have it!"</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/biography">Biography</a></li>
              <li><a href="/works">Works</a></li>
              <li><a href="/quotes">Quotes</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Legacy</h4>
            <p>
              Remembering the Father of Indian Unrest, 
              the Pioneer of Indian Independence Movement
            </p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Tilak Tribute. Created with respect and admiration.</p>
          <p>1856 - 1920 | Forever in our hearts</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;