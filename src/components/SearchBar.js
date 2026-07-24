import React from 'react';

export default function SearchBar({
  searchTerm,
  setSearchTerm,
  selectedCountry,
  setSelectedCountry,
  sortOrder,
  setSortOrder,
  countries = [],
  onReset,
}) {
  return (
    <div className="bento-card mb-4">
      <div className="row g-3 align-items-center">
        {/* Search Input */}
        <div className="col-md-5">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0 text-muted ps-3">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control border-start-0 py-2 shadow-none"
              placeholder="Search by breed name or temperament..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                className="btn btn-outline-secondary border-start-0"
                type="button"
                onClick={() => setSearchTerm('')}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>
        </div>

        {/* Country Filter */}
        <div className="col-md-3 col-sm-6">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0 text-muted">
              <i className="bi bi-globe"></i>
            </span>
            <select
              className="form-select border-start-0 py-2 shadow-none"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
            >
              <option value="">All Countries</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Sort Order */}
        <div className="col-md-3 col-sm-6">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0 text-muted">
              <i className="bi bi-sort-alpha-down"></i>
            </span>
            <select
              className="form-select border-start-0 py-2 shadow-none"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="A-Z">Sort A to Z</option>
              <option value="Z-A">Sort Z to A</option>
              <option value="intelligence">Most Intelligent</option>
            </select>
          </div>
        </div>

        {/* Reset Filters */}
        <div className="col-md-1 text-md-end text-center">
          <button
            type="button"
            className="btn btn-secondary-custom btn-sm w-100 py-2"
            onClick={onReset}
            title="Reset Filters"
          >
            <i className="bi bi-arrow-counterclockwise"></i> Clear
          </button>
        </div>
      </div>
    </div>
  );
}
