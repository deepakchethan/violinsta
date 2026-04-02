import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Violinista</h3>
          <p>Master the violin through structured practice and dedicated learning.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Daily Practice</a></li>
            <li><a href="/lessons">Lessons</a></li>
            <li><a href="/progress">Progress</a></li>
            <li><a href="/tools">Tools</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Resources</h4>
          <ul>
            <li><a href="#">Getting Started Guide</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Support</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Violinista. Built with passion for music education.</p>
      </div>
    </footer>
  );
};

export default Footer;
