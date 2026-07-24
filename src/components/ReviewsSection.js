import React, { useState, useEffect } from 'react';

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    breedName: 'Maine Coon',
    reviewer: 'Sarah Jenkins',
    rating: 5,
    date: '2026-07-15',
    comment: 'Gentle giant indeed! Super affectionate, loves following me around the house, and gets along wonderfully with my Golden Retriever.',
    verifiedOwner: true,
  },
  {
    id: 'rev-2',
    breedName: 'Siamese',
    reviewer: 'Michael Chen',
    rating: 5,
    date: '2026-07-10',
    comment: 'Extremely vocal and intelligent! My Siamese cat literally communicates with me all day. Very energetic and loving.',
    verifiedOwner: true,
  },
  {
    id: 'rev-3',
    breedName: 'Bengal',
    reviewer: 'Elena Rostova',
    rating: 4,
    date: '2026-06-28',
    comment: 'High energy and stunning wild leopard markings. Needs plenty of climbing trees and active toys to stay entertained!',
    verifiedOwner: true,
  },
  {
    id: 'rev-4',
    breedName: 'Abyssinian',
    reviewer: 'David K.',
    rating: 5,
    date: '2026-06-14',
    comment: 'Incredibly agile, curious, and playful. One of the smartest breeds I have ever owned!',
    verifiedOwner: true,
  },
];

export default function ReviewsSection({ breeds = [] }) {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('cat_user_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch (e) {
      return INITIAL_REVIEWS;
    }
  });

  const [selectedFilter, setSelectedFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [newReview, setNewReview] = useState({
    breedName: '',
    reviewer: '',
    rating: 5,
    comment: '',
  });

  useEffect(() => {
    try {
      localStorage.setItem('cat_user_reviews', JSON.stringify(reviews));
    } catch (e) {
      console.error('Failed to save reviews:', e);
    }
  }, [reviews]);

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.breedName || !newReview.reviewer || !newReview.comment) {
      alert('Please fill in all required fields to submit your review.');
      return;
    }

    const reviewObj = {
      id: `rev-${Date.now()}`,
      breedName: newReview.breedName,
      reviewer: newReview.reviewer,
      rating: Number(newReview.rating),
      date: new Date().toISOString().split('T')[0],
      comment: newReview.comment,
      verifiedOwner: true,
    };

    setReviews([reviewObj, ...reviews]);
    setNewReview({ breedName: '', reviewer: '', rating: 5, comment: '' });
    setShowAddModal(false);
  };

  const filteredReviews = selectedFilter === 'All'
    ? reviews
    : reviews.filter((r) => r.breedName.toLowerCase() === selectedFilter.toLowerCase());

  return (
    <div className="bento-card bg-white border p-4 p-md-5 mb-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <span className="badge bg-primary-subtle-custom px-3 py-1.5 rounded-pill fw-semibold mb-2">
            <i className="bi bi-chat-heart-fill me-1"></i> Community Feedback
          </span>
          <h3 className="fw-bold text-dark mb-1">Cat Breed User Reviews</h3>
          <p className="text-muted small mb-0">
            Real feedback and pet owner experiences for cataloged cat breeds.
          </p>
        </div>
        <button
          className="btn btn-primary-custom btn-sm align-self-start align-self-md-auto"
          onClick={() => setShowAddModal(true)}
        >
          <i className="bi bi-pencil-square me-1"></i> Write a Review
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="d-flex gap-2 flex-wrap mb-4 pb-2 border-bottom">
        <button
          className={`btn btn-sm ${
            selectedFilter === 'All' ? 'btn-primary-custom' : 'btn-secondary-custom'
          }`}
          onClick={() => setSelectedFilter('All')}
        >
          All Reviews ({reviews.length})
        </button>
        {Array.from(new Set(reviews.map((r) => r.breedName))).map((breed) => (
          <button
            key={breed}
            className={`btn btn-sm ${
              selectedFilter === breed ? 'btn-primary-custom' : 'btn-secondary-custom'
            }`}
            onClick={() => setSelectedFilter(breed)}
          >
            {breed}
          </button>
        ))}
      </div>

      {/* Reviews Grid */}
      <div className="row g-3">
        {filteredReviews.length === 0 ? (
          <div className="col-12 text-center py-4 text-muted">
            No reviews yet for this breed. Be the first to leave a review!
          </div>
        ) : (
          filteredReviews.map((rev) => (
            <div key={rev.id} className="col-md-6">
              <div className="p-3.5 rounded-4 border bg-light h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge badge-origin">{rev.breedName}</span>
                    <div className="text-warning small">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <i
                          key={star}
                          className={`bi ${
                            star <= rev.rating ? 'bi-star-fill' : 'bi-star opacity-25'
                          }`}
                        ></i>
                      ))}
                    </div>
                  </div>
                  <p className="text-dark small mb-3 fst-italic">"{rev.comment}"</p>
                </div>
                <div className="d-flex justify-content-between align-items-center text-muted extra-small pt-2 border-top">
                  <span className="fw-semibold text-dark">
                    <i className="bi bi-person-circle me-1 text-orange"></i> {rev.reviewer}
                  </span>
                  <span>{rev.date}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Review Modal */}
      {showAddModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content custom-modal-content p-3">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold text-dark">Share Your Cat Breed Review</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowAddModal(false)}
                ></button>
              </div>
              <form onSubmit={handleAddReview}>
                <div className="modal-body py-3">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-dark">
                      Select Breed <span className="text-danger">*</span>
                    </label>
                    <select
                      className="form-select shadow-none"
                      value={newReview.breedName}
                      onChange={(e) =>
                        setNewReview({ ...newReview, breedName: e.target.value })
                      }
                      required
                    >
                      <option value="">-- Choose Cat Breed --</option>
                      {breeds.length > 0
                        ? breeds.map((b) => (
                            <option key={b.id} value={b.name}>
                              {b.name}
                            </option>
                          ))
                        : INITIAL_REVIEWS.map((r) => (
                            <option key={r.breedName} value={r.breedName}>
                              {r.breedName}
                            </option>
                          ))}
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-dark">
                      Your Name / Handle <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control shadow-none"
                      placeholder="e.g. Alex M."
                      value={newReview.reviewer}
                      onChange={(e) =>
                        setNewReview({ ...newReview, reviewer: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-dark">
                      Rating (1-5 Stars)
                    </label>
                    <select
                      className="form-select shadow-none"
                      value={newReview.rating}
                      onChange={(e) =>
                        setNewReview({ ...newReview, rating: Number(e.target.value) })
                      }
                    >
                      <option value="5">⭐⭐⭐⭐⭐ (5 Stars - Excellent)</option>
                      <option value="4">⭐⭐⭐⭐ (4 Stars - Great)</option>
                      <option value="3">⭐⭐⭐ (3 Stars - Average)</option>
                      <option value="2">⭐⭐ (2 Stars - Below Average)</option>
                      <option value="1">⭐ (1 Star - Poor)</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-dark">
                      Your Review & Experience <span className="text-danger">*</span>
                    </label>
                    <textarea
                      rows="3"
                      className="form-control shadow-none"
                      placeholder="Share temperament details, grooming needs, behavior..."
                      value={newReview.comment}
                      onChange={(e) =>
                        setNewReview({ ...newReview, comment: e.target.value })
                      }
                      required
                    ></textarea>
                  </div>
                </div>

                <div className="modal-footer border-0 pt-0">
                  <button
                    type="button"
                    className="btn btn-secondary-custom btn-sm"
                    onClick={() => setShowAddModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary-custom btn-sm px-4">
                    Submit Review
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
