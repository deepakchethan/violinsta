import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className="logo">
          <span className="logo-icon">♪</span>
          Violinista
        </Link>
        <ul className="nav-links">
          <li>
            <Link to="/" className={isActive('/') ? 'active' : ''}>
              Daily Practice
            </Link>
          </li>
          <li>
            <Link to="/lessons" className={isActive('/lessons') || location.pathname.startsWith('/lesson/') ? 'active' : ''}>
              Lessons
            </Link>
          </li>
          <li>
            <Link to="/progress" className={isActive('/progress') ? 'active' : ''}>
              Progress
            </Link>
          </li>
          <li>
            <Link to="/tools" className={isActive('/tools') ? 'active' : ''}>
              Tools
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
