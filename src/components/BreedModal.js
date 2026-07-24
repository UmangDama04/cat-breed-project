import React from 'react';
import { getBreedImageUrl } from '../services/catApi';

export default function BreedModal({ breed, onClose, onToggleCompare, isCompared }) {
  if (!breed) return null;

  const imageUrl = getBreedImageUrl(breed);

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content custom-modal-content p-2">
          {/* Header */}
          <div className="modal-header border-0 pb-0">
            <div className="d-flex align-items-center gap-2">
              <span className="badge badge-origin">
                <i className="bi bi-geo-alt-fill me-1"></i>
                {breed.origin || 'Unknown'}
              </span>
              <h4 className="modal-title fw-bold mb-0 text-dark">{breed.name}</h4>
            </div>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            ></button>
          </div>

          {/* Body */}
          <div className="modal-body py-3">
            <div className="row g-4">
              {/* Left Column: Image & Quick Stats */}
              <div className="col-md-5">
                <div
                  className="rounded-4 overflow-hidden mb-3 border shadow-sm"
                  style={{ maxHeight: '280px', backgroundColor: '#f3f4f6' }}
                >
                  <img
                    src={imageUrl}
                    alt={breed.name}
                    className="w-100 h-100 object-fit-cover"
                    style={{ minHeight: '220px', objectFit: 'cover' }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80';
                    }}
                  />
                </div>

                <div className="bg-light p-3 rounded-4 border">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted small">
                      <i className="bi bi-hourglass-split me-1 text-warning"></i>
                      Lifespan
                    </span>
                    <span className="fw-semibold small">{breed.life_span} years</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted small">
                      <i className="bi bi-box-seam me-1 text-primary"></i>
                      Weight
                    </span>
                    <span className="fw-semibold small">
                      {breed.weight?.metric ? `${breed.weight.metric} kg` : 'N/A'}
                    </span>
                  </div>
                  {breed.cfa_url && (
                    <div className="text-center mt-2 pt-2 border-top">
                      <a
                        href={breed.cfa_url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-link btn-sm text-decoration-none text-orange p-0"
                      >
                        <i className="bi bi-box-arrow-up-right me-1"></i> CFA Registry Profile
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Description & Skill Bars */}
              <div className="col-md-7">
                <h6 className="fw-bold text-dark mb-2">Description</h6>
                <p className="text-muted small mb-3 leading-relaxed">
                  {breed.description || 'No detailed description available for this cat breed.'}
                </p>

                <h6 className="fw-bold text-dark mb-2">Temperament</h6>
                <p className="small mb-3">
                  {breed.temperament ? (
                    breed.temperament.split(',').map((t, i) => (
                      <span key={i} className="badge-temperament me-1 mb-1">
                        {t.trim()}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted">Not specified</span>
                  )}
                </p>

                <h6 className="fw-bold text-dark mb-3">Key Attributes</h6>

                {/* Intelligence */}
                <div className="mb-2">
                  <div className="d-flex justify-content-between small fw-medium mb-1">
                    <span>
                      <i className="bi bi-lightbulb text-warning me-1"></i> Intelligence
                    </span>
                    <span>{breed.intelligence || 0} / 5</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar progress-bar-primary"
                      role="progressbar"
                      style={{ width: `${((breed.intelligence || 0) / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Affection Level */}
                <div className="mb-2">
                  <div className="d-flex justify-content-between small fw-medium mb-1">
                    <span>
                      <i className="bi bi-heart-fill text-danger me-1"></i> Affection Level
                    </span>
                    <span>{breed.affection_level || 0} / 5</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar progress-bar-secondary"
                      role="progressbar"
                      style={{ width: `${((breed.affection_level || 0) / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Energy Level */}
                <div className="mb-2">
                  <div className="d-flex justify-content-between small fw-medium mb-1">
                    <span>
                      <i className="bi bi-lightning-charge-fill text-warning me-1"></i> Energy Level
                    </span>
                    <span>{breed.energy_level || 0} / 5</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar progress-bar-success"
                      role="progressbar"
                      style={{ width: `${((breed.energy_level || 0) / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Child Friendly */}
                {breed.child_friendly && (
                  <div className="mb-2">
                    <div className="d-flex justify-content-between small fw-medium mb-1">
                      <span>
                        <i className="bi bi-people-fill text-info me-1"></i> Child Friendly
                      </span>
                      <span>{breed.child_friendly} / 5</span>
                    </div>
                    <div className="progress">
                      <div
                        className="progress-bar bg-info"
                        role="progressbar"
                        style={{ width: `${(breed.child_friendly / 5) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="modal-footer border-0 pt-0">
            <button
              type="button"
              className={`btn btn-sm ${
                isCompared ? 'btn-success text-white' : 'btn-outline-primary-custom'
              }`}
              onClick={() => onToggleCompare(breed)}
            >
              <i className={`bi ${isCompared ? 'bi-check-circle-fill' : 'bi-plus-circle'} me-1`}></i>
              {isCompared ? 'In Compare List' : 'Add to Compare'}
            </button>
            <button type="button" className="btn btn-secondary-custom btn-sm" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
