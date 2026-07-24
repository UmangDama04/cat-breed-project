import React from 'react';
import { getBreedImageUrl } from '../services/catApi';

export default function ComparisonTable({ breed1, breed2, onRemove }) {
  if (!breed1 && !breed2) {
    return (
      <div className="bento-card text-center py-5">
        <i className="bi bi-arrow-left-right text-muted display-4 mb-3 d-block"></i>
        <h5 className="fw-bold">No Breeds Selected for Comparison</h5>
        <p className="text-muted mb-0">
          Select two cat breeds from the Explore page or from the dropdowns above to compare their traits side by side.
        </p>
      </div>
    );
  }

  const renderRatingBar = (val = 0, colorClass = 'progress-bar-primary') => (
    <div>
      <div className="d-flex justify-content-between small fw-bold mb-1">
        <span>{val} / 5</span>
      </div>
      <div className="progress" style={{ height: '8px' }}>
        <div
          className={`progress-bar ${colorClass}`}
          role="progressbar"
          style={{ width: `${(val / 5) * 100}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <div className="bento-card p-0 overflow-hidden shadow-sm border">
      <div className="table-responsive">
        <table className="table comparison-table mb-0 align-middle">
          <thead>
            <tr>
              <th style={{ width: '24%' }} className="text-muted">
                Trait
              </th>
              <th style={{ width: '38%' }} className="text-center">
                {breed1 ? (
                  <div>
                    <div className="d-flex align-items-center justify-content-center mb-2">
                      <img
                        src={getBreedImageUrl(breed1)}
                        alt={breed1.name}
                        className="rounded-circle border me-2"
                        style={{ width: '45px', height: '45px', objectFit: 'cover' }}
                      />
                      <span className="fw-bold fs-5">{breed1.name}</span>
                    </div>
                    {onRemove && (
                      <button
                        className="btn btn-sm btn-outline-danger py-0 px-2 small"
                        onClick={() => onRemove(breed1.id)}
                      >
                        <i className="bi bi-trash me-1"></i> Remove
                      </button>
                    )}
                  </div>
                ) : (
                  <span className="text-muted fst-italic">Select First Breed</span>
                )}
              </th>
              <th style={{ width: '38%' }} className="text-center">
                {breed2 ? (
                  <div>
                    <div className="d-flex align-items-center justify-content-center mb-2">
                      <img
                        src={getBreedImageUrl(breed2)}
                        alt={breed2.name}
                        className="rounded-circle border me-2"
                        style={{ width: '45px', height: '45px', objectFit: 'cover' }}
                      />
                      <span className="fw-bold fs-5">{breed2.name}</span>
                    </div>
                    {onRemove && (
                      <button
                        className="btn btn-sm btn-outline-danger py-0 px-2 small"
                        onClick={() => onRemove(breed2.id)}
                      >
                        <i className="bi bi-trash me-1"></i> Remove
                      </button>
                    )}
                  </div>
                ) : (
                  <span className="text-muted fst-italic">Select Second Breed</span>
                )}
              </th>
            </tr>
          </thead>
          <tbody>
            {/* Origin */}
            <tr>
              <td className="fw-semibold">
                <i className="bi bi-geo-alt text-orange me-2"></i> Origin
              </td>
              <td className="text-center fw-medium">{breed1?.origin || '—'}</td>
              <td className="text-center fw-medium">{breed2?.origin || '—'}</td>
            </tr>

            {/* Lifespan */}
            <tr>
              <td className="fw-semibold">
                <i className="bi bi-clock-history text-warning me-2"></i> Lifespan
              </td>
              <td className="text-center fw-medium">{breed1?.life_span ? `${breed1.life_span} yrs` : '—'}</td>
              <td className="text-center fw-medium">{breed2?.life_span ? `${breed2.life_span} yrs` : '—'}</td>
            </tr>

            {/* Weight */}
            <tr>
              <td className="fw-semibold">
                <i className="bi bi-box-seam text-primary me-2"></i> Weight (kg)
              </td>
              <td className="text-center fw-medium">{breed1?.weight?.metric ? `${breed1.weight.metric} kg` : '—'}</td>
              <td className="text-center fw-medium">{breed2?.weight?.metric ? `${breed2.weight.metric} kg` : '—'}</td>
            </tr>

            {/* Intelligence */}
            <tr>
              <td className="fw-semibold">
                <i className="bi bi-lightbulb text-warning me-2"></i> Intelligence
              </td>
              <td>{breed1 ? renderRatingBar(breed1.intelligence, 'progress-bar-primary') : '—'}</td>
              <td>{breed2 ? renderRatingBar(breed2.intelligence, 'progress-bar-primary') : '—'}</td>
            </tr>

            {/* Affection Level */}
            <tr>
              <td className="fw-semibold">
                <i className="bi bi-heart-fill text-danger me-2"></i> Affection
              </td>
              <td>{breed1 ? renderRatingBar(breed1.affection_level, 'progress-bar-secondary') : '—'}</td>
              <td>{breed2 ? renderRatingBar(breed2.affection_level, 'progress-bar-secondary') : '—'}</td>
            </tr>

            {/* Energy Level */}
            <tr>
              <td className="fw-semibold">
                <i className="bi bi-lightning-charge text-warning me-2"></i> Energy
              </td>
              <td>{breed1 ? renderRatingBar(breed1.energy_level, 'progress-bar-success') : '—'}</td>
              <td>{breed2 ? renderRatingBar(breed2.energy_level, 'progress-bar-success') : '—'}</td>
            </tr>

            {/* Temperament */}
            <tr>
              <td className="fw-semibold">
                <i className="bi bi-tags text-indigo me-2"></i> Temperament
              </td>
              <td className="small text-muted">{breed1?.temperament || '—'}</td>
              <td className="small text-muted">{breed2?.temperament || '—'}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
