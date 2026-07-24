import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container py-5 my-5 text-center">
      <div className="bento-card max-w-lg mx-auto py-5 bg-white border">
        <div className="display-1 fw-bold text-orange mb-2">404</div>
        <h3 className="fw-bold text-dark mb-3">Page Not Found</h3>
        <p className="text-muted mb-4 px-3">
          Oops! The cat breed page or route you are looking for doesn't exist or has wandered off.
        </p>
        <Link to="/" className="btn btn-primary-custom px-4 py-2">
          <i className="bi bi-house-door me-2"></i> Return to Homepage
        </Link>
      </div>
    </div>
  );
}
