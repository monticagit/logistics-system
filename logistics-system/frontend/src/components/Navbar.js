import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">flexport</div>
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <span className="search-text">Search (/)</span>
        </div>
      </div>
      <div className="navbar-center">
        <a href="#" className="nav-link active">Overview</a>
        <a href="#" className="nav-link">Purchase Orders</a>
        <a href="#" className="nav-link">Freight ▼</a>
        <a href="#" className="nav-link">Customs ▼</a>
        <a href="#" className="nav-link">Finance ▼</a>
        <a href="#" className="nav-link">Insights ▼</a>
        <a href="#" className="nav-link">Business Profile ▼</a>
        <a href="#" className="nav-link">Tasks</a>
      </div>
      <div className="navbar-right">
        <span className="nav-icon">?</span>
        <div className="notification-icon">
          🔔
          <span className="notification-badge">12</span>
        </div>
        <div className="user-avatar">RP</div>
      </div>
    </nav>
  );
};

export default Navbar;
