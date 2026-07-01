import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>About Yaashi</h4>
          <p>Your trusted cab service in Ajmer & Pushkar region</p>
          <p>Clean cars, verified drivers, 24/7 support</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/booking">Book Now</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>📞 24/7 Support: +91-XXXXXXXXXX</p>
          <p>📧 Email: support@yaashitravels.com</p>
          <p>💬 WhatsApp: +91-XXXXXXXXXX</p>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <ul>
            <li><a href="#facebook">Facebook</a></li>
            <li><a href="#instagram">Instagram</a></li>
            <li><a href="#twitter">Twitter</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Yaashi Tour and Travels. All rights reserved.</p>
        <p>
          <a href="#privacy">Privacy Policy</a> | 
          <a href="#terms">Terms of Service</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
