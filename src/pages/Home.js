import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import StatisticsCard from '../components/StatisticsCard';
import BreedCard from '../components/BreedCard';
import LoadingSpinner from '../components/LoadingSpinner';
import BreedModal from '../components/BreedModal';
import ReviewsSection from '../components/ReviewsSection';
import { fetchBreeds, calculateBreedStats } from '../services/catApi';

export default function Home({ compareList, onToggleCompare }) {
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedBreed, setSelectedBreed] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchBreeds();
        setBreeds(data);
      } catch (err) {
        setError('Failed to connect to The Cat API. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const stats = calculateBreedStats(breeds);
  const featuredBreeds = breeds.slice(0, 3);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/explore');
    }
  };

  return (
    <div className="container py-4">
      {/* Bento Hero Section */}
      <div className="row g-4 mb-4">
        {/* Main Hero Card */}
        <div className="col-lg-8">
          <div className="bento-card h-100 d-flex flex-column justify-content-between p-4 p-md-5 bg-white border">
            <div>
              <span className="badge bg-primary-subtle-custom px-3 py-2 rounded-pill fw-semibold mb-3">
                <i className="bi bi-stars me-1"></i> Interactive Cat Knowledge Base
              </span>
              <h1 className="display-5 fw-extrabold text-dark tracking-tight mb-3">
                Discover & Explore <br />
                <span className="text-orange">Cat Breeds Worldwide</span>
              </h1>
              <p className="lead text-muted mb-4" style={{ maxWidth: '580px' }}>
                Welcome to Cat Breed Explorer — a modern web application designed to help pet lovers, enthusiasts, and researchers analyze temperament, lifespan, and intelligence across various feline breeds.
              </p>
            </div>

            {/* Hero Quick Search Bar */}
            <form onSubmit={handleQuickSearch} className="row g-2 align-items-center">
              <div className="col-sm-8">
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 text-muted">
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control bg-light border-start-0 py-2.5 shadow-none"
                    placeholder="Search breed (e.g. Persian, Siamese)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-sm-4">
                <button type="submit" className="btn btn-primary-custom w-100 py-2.5">
                  Search Breeds
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Hero Side Bento Graphic / Intro Card */}
        <div className="col-lg-4">
          <div className="bento-card h-100 bg-white border d-flex flex-column justify-content-between p-4">
            <div>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span className="badge bg-warning text-dark fw-bold rounded-pill px-3 py-1">
                  Featured API
                </span>
                <i className="bi bi-cat-fill fs-2 text-orange"></i>
              </div>
              <h4 className="fw-bold text-dark mb-2">Powered by The Cat API</h4>
              <p className="text-muted small">
                Fetching real-time data including breed origins, temperaments, weight, lifespan, and high-definition photography straight from open cloud repositories.
              </p>
            </div>

            <div className="mt-4 pt-3 border-top">
              <div className="d-flex align-items-center gap-3">
                <div className="avatar bg-light border p-2 rounded-circle text-center" style={{ width: '48px', height: '48px' }}>
                  <i className="bi bi-people-fill text-indigo fs-5"></i>
                </div>
                <div>
                  <div className="fw-bold small text-dark">Global Feline Database</div>
                  <div className="text-muted small">Real-time Verified Specs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Cards Section */}
      <div className="row g-3 mb-5">
        <div className="col-md-4">
          <StatisticsCard
            icon="bi-journal-bookmark-fill"
            title="Total Breeds"
            value={loading ? '...' : stats.totalBreeds}
            subtitle="Cataloged in database"
            iconBg="#fff7ed"
            iconColor="#ea580c"
          />
        </div>
        <div className="col-md-4">
          <StatisticsCard
            icon="bi-globe-americas"
            title="Countries Represented"
            value={loading ? '...' : stats.countries}
            subtitle="Global origins tracked"
            iconBg="#eef2ff"
            iconColor="#4f46e5"
          />
        </div>
        <div className="col-md-4">
          <StatisticsCard
            icon="bi-hdd-network-fill"
            title="API Connection"
            value={stats.status}
            subtitle="The Cat API Cloud Endpoint"
            iconBg="#ecfdf5"
            iconColor="#059669"
          />
        </div>
      </div>

      {/* Featured Cat Breeds Section */}
      <div className="mb-5">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center mb-4 gap-2">
          <div>
            <h3 className="fw-bold mb-1 text-dark">Featured Cat Breeds</h3>
            <p className="text-muted small mb-0">Popular breeds highlighted for exploration</p>
          </div>
          <Link to="/explore" className="btn btn-outline-primary-custom btn-sm">
            Explore All Breeds <i className="bi bi-arrow-right ms-1"></i>
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner message="Loading featured breeds..." />
        ) : error ? (
          <div className="alert alert-warning border text-center my-3">{error}</div>
        ) : (
          <div className="row g-4">
            {featuredBreeds.map((breed) => (
              <div key={breed.id} className="col-md-4">
                <BreedCard
                  breed={breed}
                  onSelectBreed={setSelectedBreed}
                  onToggleCompare={onToggleCompare}
                  isCompared={compareList.some((b) => b.id === breed.id)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User Reviews Section */}
      <ReviewsSection breeds={breeds} />

      {/* Short Introduction & CTA Bento Section */}
      <div className="bento-card bg-white border p-4 p-md-5 text-center">
        <div className="max-w-2xl mx-auto">
          <i className="bi bi-compass text-orange display-4 mb-3 d-inline-block"></i>
          <h3 className="fw-bold text-dark mb-3">Ready to Find Your Favorite Cat Breed?</h3>
          <p className="text-muted mb-4 px-md-5">
            Use our interactive filter system to search by origin country, temperament, or intelligence score. Compare any two breeds side by side with detailed attribute progress bars!
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/explore" className="btn btn-primary-custom px-4 py-2.5">
              <i className="bi bi-grid-3x3-gap me-2"></i> Browse All Breeds
            </Link>
            <Link to="/compare" className="btn btn-secondary-custom px-4 py-2.5">
              <i className="bi bi-arrow-left-right me-2"></i> Compare Breeds
            </Link>
          </div>
        </div>
      </div>

      {/* Modal View for Selected Breed */}
      {selectedBreed && (
        <BreedModal
          breed={selectedBreed}
          onClose={() => setSelectedBreed(null)}
          onToggleCompare={onToggleCompare}
          isCompared={compareList.some((b) => b.id === selectedBreed.id)}
        />
      )}
    </div>
  );
}
