import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import BreedCard from '../components/BreedCard';
import LoadingSpinner from '../components/LoadingSpinner';
import BreedModal from '../components/BreedModal';
import { fetchBreeds } from '../services/catApi';

export default function Explore({ compareList, onToggleCompare }) {
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedBreed, setSelectedBreed] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [sortOrder, setSortOrder] = useState('A-Z');

  useEffect(() => {
    async function loadBreeds() {
      try {
        setLoading(true);
        const data = await fetchBreeds();
        setBreeds(data);
      } catch (err) {
        setError('Failed to fetch breeds from API. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    loadBreeds();
  }, []);

  // Update query param if search term changes
  useEffect(() => {
    if (searchTerm) {
      setSearchParams({ search: searchTerm });
    } else {
      setSearchParams({});
    }
  }, [searchTerm, setSearchParams]);

  // Extract list of unique countries for filter dropdown
  const countries = useMemo(() => {
    const set = new Set(breeds.map((b) => b.origin).filter(Boolean));
    return Array.from(set).sort();
  }, [breeds]);

  // Filter & Sort Logic
  const filteredBreeds = useMemo(() => {
    return breeds
      .filter((breed) => {
        // Search term matching name or temperament
        const term = searchTerm.toLowerCase().trim();
        const matchesSearch =
          !term ||
          breed.name.toLowerCase().includes(term) ||
          (breed.temperament && breed.temperament.toLowerCase().includes(term)) ||
          (breed.origin && breed.origin.toLowerCase().includes(term));

        // Country filter matching
        const matchesCountry =
          !selectedCountry || breed.origin === selectedCountry;

        return matchesSearch && matchesCountry;
      })
      .sort((a, b) => {
        if (sortOrder === 'A-Z') {
          return a.name.localeCompare(b.name);
        } else if (sortOrder === 'Z-A') {
          return b.name.localeCompare(a.name);
        } else if (sortOrder === 'intelligence') {
          return (b.intelligence || 0) - (a.intelligence || 0);
        }
        return 0;
      });
  }, [breeds, searchTerm, selectedCountry, sortOrder]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCountry('');
    setSortOrder('A-Z');
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-extrabold text-dark mb-1">
          <i className="bi bi-grid-3x3-gap text-orange me-2"></i> Explore Cat Breeds
        </h2>
        <p className="text-muted">
          Filter and search through {breeds.length} official breeds cataloged from around the world.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCountry={selectedCountry}
        setSelectedCountry={setSelectedCountry}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        countries={countries}
        onReset={handleResetFilters}
      />

      {/* Content Section */}
      {loading ? (
        <LoadingSpinner message="Fetching breeds from The Cat API..." />
      ) : error ? (
        <div className="alert alert-danger border my-4 p-4 text-center rounded-4">
          <i className="bi bi-exclamation-triangle-fill text-danger fs-3 d-block mb-2"></i>
          {error}
        </div>
      ) : filteredBreeds.length === 0 ? (
        <div className="bento-card text-center py-5 my-4">
          <i className="bi bi-search-heart display-4 text-muted mb-3 d-block"></i>
          <h5 className="fw-bold text-dark">No Breeds Found</h5>
          <p className="text-muted mb-3">
            No cat breeds matched your current search parameters.
          </p>
          <button className="btn btn-primary-custom btn-sm" onClick={handleResetFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="text-muted small fw-medium">
              Showing <strong className="text-dark">{filteredBreeds.length}</strong> of {breeds.length} breeds
            </span>
          </div>

          <div className="row g-4">
            {filteredBreeds.map((breed) => (
              <div key={breed.id} className="col-lg-4 col-md-6">
                <BreedCard
                  breed={breed}
                  onSelectBreed={setSelectedBreed}
                  onToggleCompare={onToggleCompare}
                  isCompared={compareList.some((b) => b.id === breed.id)}
                />
              </div>
            ))}
          </div>
        </>
      )}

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
