import React from 'react';

export default function LoadingSpinner({ message = 'Fetching cat breeds...' }) {
  return (
    <div className="text-center py-5 my-4">
      <div className="spinner-border text-warning mb-3" style={{ width: '3rem', height: '3rem' }} role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="text-muted fw-medium fs-5">
        <i className="bi bi-cat me-2 text-warning"></i>
        {message}
      </p>
    </div>
  );
}
