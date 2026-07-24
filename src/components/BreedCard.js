import React from 'react';
import { getBreedImageUrl } from '../services/catApi';

export default function BreedCard({
  breed,
  onSelectBreed,
  onToggleCompare,
  isCompared = false,
}) {
  const imageUrl = getBreedImageUrl(breed);
  const temperaments = breed.temperament
    ? breed.temperament.split(',').slice(0, 3)
    : [];

  return (
    <div className="bento-card bento-card-hover h-100 d-flex flex-column">
      {/* Card Image */}
      <div className="breed-card-img-wrapper mb-3">
        <img
          src={imageUrl}
          alt={breed.name}
          className="breed-card-img"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80';
          }}
        />
        <span className="badge badge-origin position-absolute top-0 end-0 m-2 shadow-sm">
          <i className="bi bi-geo-alt-fill me-1"></i>
          {breed.origin || 'Unknown'}
        </span>
      </div>

      {/* Card Body */}
      <div className="d-flex flex-column flex-grow-1">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="fw-bold mb-0 text-dark">{breed.name}</h5>
          <span className="text-muted small">
            <i className="bi bi-clock-history me-1 text-warning"></i>
            {breed.life_span} yrs
          </span>
        </div>

        {/* Intelligence indicator */}
        <div className="d-flex align-items-center mb-2 small text-muted">
          <span className="me-2 fw-medium">Intelligence:</span>
          <div className="d-flex text-warning">
            {[1, 2, 3, 4, 5].map((star) => (
              <i
                key={star}
                className={`bi ${
                  star <= (breed.intelligence || 3)
                    ? 'bi-star-fill'
                    : 'bi-star text-secondary opacity-25'
                }`}
              ></i>
            ))}
          </div>
          <span className="ms-2 fw-semibold text-dark">
            {breed.intelligence}/5
          </span>
        </div>

        {/* Temperament Tags */}
        <div className="mb-3 flex-grow-1">
          {temperaments.map((temp, index) => (
            <span key={index} className="badge-temperament">
              {temp.trim()}
            </span>
          ))}
          {breed.temperament && breed.temperament.split(',').length > 3 && (
            <span className="badge-temperament bg-light text-muted">
              +{breed.temperament.split(',').length - 3} more
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="d-flex gap-2 mt-auto pt-2 border-top">
          <button
            className="btn btn-primary-custom btn-sm flex-grow-1 d-flex align-items-center justify-content-center gap-1"
            onClick={() => onSelectBreed(breed)}
          >
            <i className="bi bi-eye-fill"></i> View Details
          </button>
          <button
            className={`btn btn-sm d-flex align-items-center justify-content-center px-3 ${
              isCompared
                ? 'btn-success text-white'
                : 'btn-secondary-custom'
            }`}
            onClick={() => onToggleCompare(breed)}
            title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
          >
            <i className={`bi ${isCompared ? 'bi-check-lg' : 'bi-plus-lg'}`}></i>
          </button>
        </div>
      </div>
    </div>
  );
}
