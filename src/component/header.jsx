import React from 'react';
import './header.css';
import './darkmode.css';

function Header({ onToggleDarkMode, onLogout }) {
  return (
    <header>
      <div className="header-wrapper">
        <div className="left-side">
          <h1 className="title">Task Manager</h1>
          <nav>
            <ul className="menu">
              <li>Home</li>
            </ul>
          </nav>
        </div>
        <div className="right-side">
          <button onClick={onToggleDarkMode} className="btn">
            Toggle Dark Mode
          </button>
          <button onClick={onLogout} className="btn logout-btn">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
