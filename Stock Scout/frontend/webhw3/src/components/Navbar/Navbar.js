
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css'; 

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark " style={{ backgroundColor: '#1d259a'}}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/search/home">Stock Search</Link>
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleNavbar}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto"> 
            <li className="nav-item">
              <NavLink 
                className="nav-link" 
                activeClassName="active" 
                to="/search/home"
                exact
              >
                Search
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className="nav-link" 
                activeClassName="active" 
                to="/watchlist"
              >
                Watchlist
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className="nav-link" 
                activeClassName="active" 
                to="/portfolio"
              >
                Portfolio
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

