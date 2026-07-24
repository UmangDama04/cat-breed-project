import React, { useState, useEffect } from 'react';
import ComparisonTable from '../components/ComparisonTable';
import IntelligenceChart from '../components/IntelligenceChart';
import LoadingSpinner from '../components/LoadingSpinner';
import { fetchBreeds } from '../services/catApi';

export default function Compare({ compareList = [], onRemoveFromCompare }) {
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId1, setSelectedId1] = useState('');
  const [selectedId2, setSelectedId2] = useState('');

  // Load breeds only once
  useEffect(() => {
    async function loadBreeds() {
      try {
        setLoading(true);

        const data = await fetchBreeds();
        setBreeds(data);

        // Set a default second breed
        if (data.length > 1) {
          setSelectedId2(data[1].id);
        }
      } catch (err) {
        console.error('Failed to load breeds for comparison:', err);
      } finally {
        setLoading(false);
      }
    }

    loadBreeds();
  }, []);

  // Update selected breeds whenever compareList changes
  useEffect(() => {
    if (compareList.length >= 1) {
      setSelectedId1(compareList[0].id);
    } else {
      setSelectedId1('');
    }

    if (compareList.length >= 2) {
      setSelectedId2(compareList[1].id);
    } else if (breeds.length > 1) {
      const nextBreed = breeds.find((b) => b.id !== compareList[0]?.id);
      if (nextBreed) {
        setSelectedId2(nextBreed.id);
      }
    } else {
      setSelectedId2('');
    }
  }, [compareList, breeds]);

  const breed1 = breeds.find((b) => b.id === selectedId1);
  const breed2 = breeds.find((b) => b.id === selectedId2);

  const chartBreeds = [breed1, breed2].filter(Boolean);
  const chartDisplayBreeds =
    chartBreeds.length >= 2 ? chartBreeds : breeds.slice(0, 8);

  const handleRemoveBreed = (breedId) => {
    if (onRemoveFromCompare) {
      onRemoveFromCompare(breedId);
    }

    if (selectedId1 === breedId) {
      setSelectedId1('');
    }

    if (selectedId2 === breedId) {
      setSelectedId2('');
    }
  };

  return (
    <div className="container py-4">
      <div className="mb-4">
        <h2 className="fw-extrabold text-dark mb-1">
          <i className="bi bi-arrow-left-right text-indigo me-2"></i>
          Compare Cat Breeds
        </h2>

        <p className="text-muted">
          Select two breeds below to evaluate their origins, physical traits,
          intelligence ratings, and temperaments side by side.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner message="Loading comparison module..." />
      ) : (
        <>
          <div className="bento-card mb-4 bg-white border">
            <h6 className="fw-bold text-dark mb-3">
              <i className="bi bi-sliders me-2 text-warning"></i>
              Choose Breeds to Compare
            </h6>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label small fw-semibold text-muted">
                  Breed 1
                </label>

                <select
                  className="form-select py-2 shadow-none border"
                  value={selectedId1}
                  onChange={(e) => setSelectedId1(e.target.value)}
                >
                  <option value="">-- Choose First Breed --</option>

                  {breeds.map((b) => (
                    <option
                      key={b.id}
                      value={b.id}
                      disabled={b.id === selectedId2}
                    >
                      {b.name} ({b.origin || 'Unknown'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label small fw-semibold text-muted">
                  Breed 2
                </label>

                <select
                  className="form-select py-2 shadow-none border"
                  value={selectedId2}
                  onChange={(e) => setSelectedId2(e.target.value)}
                >
                  <option value="">-- Choose Second Breed --</option>

                  {breeds.map((b) => (
                    <option
                      key={b.id}
                      value={b.id}
                      disabled={b.id === selectedId1}
                    >
                      {b.name} ({b.origin || 'Unknown'})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mb-5">
            <ComparisonTable
              breed1={breed1}
              breed2={breed2}
              onRemove={handleRemoveBreed}
            />
          </div>

          <div className="mb-4">
            <h5 className="fw-bold text-dark mb-3">
              <i className="bi bi-bar-chart-line-fill text-orange me-2"></i>
              Intelligence Level Chart
            </h5>

            <IntelligenceChart breeds={chartDisplayBreeds} />
          </div>
        </>
      )}
    </div>
  );
}