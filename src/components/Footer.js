import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="custom-footer">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-md-5">
            <h5 className="fw-bold text-dark d-flex align-items-center gap-2">
              <i className="bi bi-cat-fill text-warning"></i> Cat Breed Explorer
            </h5>
            <p className="text-muted small mb-0">
              An interactive web application to explore, analyze, and compare cat breeds worldwide using real-time data from The Cat API.
            </p>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold mb-2">Quick Navigation</h6>
            <div className="d-flex flex-wrap gap-3 small">
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/explore" className="footer-link">Explore Breeds</Link>
              <Link to="/compare" className="footer-link">Compare Breeds</Link>
              <Link to="/about" className="footer-link">About Project</Link>
              <Link to="/contact" className="footer-link">Contact</Link>
            </div>
          </div>
          <div className="col-md-3 text-md-end">
            <span className="badge bg-light text-dark border p-2 mb-2 d-inline-block">
              <i className="bi bi-patch-check-fill text-primary me-1"></i> The Cat API Edition
            </span>
            <div className="text-muted small">
              &copy; {new Date().getFullYear()} Cat Breed Explorer
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
