import React from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Navbar({ compareCount = 0 }) {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar sticky-top">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <i className="bi bi-cat-fill text-orange"></i>
          <span>Cat Breed Explorer</span>
        </Link>
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1 my-2 my-lg-0">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                to="/"
              >
                <i className="bi bi-house-door me-1"></i> Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                to="/explore"
              >
                <i className="bi bi-grid-3x3-gap me-1"></i> Explore Breeds
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                to="/compare"
              >
                <i className="bi bi-arrow-left-right me-1"></i> Compare
                {compareCount > 0 && (
                  <span className="badge rounded-pill bg-danger ms-1">
                    {compareCount}
                  </span>
                )}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                to="/about"
              >
                <i className="bi bi-info-circle me-1"></i> About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                to="/contact"
              >
                <i className="bi bi-envelope me-1"></i> Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
