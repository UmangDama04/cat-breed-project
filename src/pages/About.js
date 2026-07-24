import React from 'react';

export default function About() {
  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-extrabold text-dark mb-1">
          <i className="bi bi-info-circle text-orange me-2"></i> About Cat Breed Explorer
        </h2>
        <p className="text-muted">
          A clean, responsive web application built with modern web technologies.
        </p>
      </div>

      <div className="row g-4">
        {/* Project Objective */}
        <div className="col-lg-6">
          <div className="bento-card h-100 bg-white border p-4">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="stat-icon-wrapper bg-primary-subtle-custom">
                <i className="bi bi-bullseye fs-4"></i>
              </div>
              <h4 className="fw-bold mb-0 text-dark">Project Objective</h4>
            </div>
            <p className="text-muted leading-relaxed mb-3">
              Cat Breed Explorer was designed to demonstrate frontend engineering principles using ReactJS, standard Fetch API async data management, responsive component hierarchy, and client-side visualization.
            </p>
            <p className="text-muted leading-relaxed mb-0">
              By consuming real-time feline data from The Cat API, this platform offers an intuitive, accessible catalog where users can filter by origin, inspect behavioral intelligence metrics, and perform side-by-side comparative analyses.
            </p>
          </div>
        </div>

        {/* Technologies Used */}
        <div className="col-lg-6">
          <div className="bento-card h-100 bg-white border p-4">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="stat-icon-wrapper bg-secondary-subtle-custom">
                <i className="bi bi-code-square fs-4"></i>
              </div>
              <h4 className="fw-bold mb-0 text-dark">Technologies Used</h4>
            </div>
            <div className="row g-2">
              {[
                { name: 'HTML5 & CSS3', desc: 'Semantic layout & modern styling', icon: 'bi-filetype-html' },
                { name: 'JavaScript (ES6)', desc: 'Async/await, array methods', icon: 'bi-filetype-js' },
                { name: 'ReactJS 19', desc: 'Functional hooks & components', icon: 'bi-react' },
                { name: 'Bootstrap 5', desc: 'Responsive grid & UI elements', icon: 'bi-bootstrap' },
                { name: 'React Router DOM', desc: 'Client-side SPA routing', icon: 'bi-signpost-split' },
                { name: 'Fetch API', desc: 'HTTP async calls to The Cat API', icon: 'bi-cloud-download' },
                { name: 'Chart.js', desc: 'Bar chart visualization', icon: 'bi-bar-chart-line' },
                { name: 'Local Storage', desc: 'Browser persistence for compare list', icon: 'bi-database' },
              ].map((tech, i) => (
                <div key={i} className="col-sm-6">
                  <div className="p-2.5 rounded-3 border bg-light d-flex align-items-center gap-2">
                    <i className={`bi ${tech.icon} text-orange fs-5`}></i>
                    <div>
                      <div className="fw-bold small text-dark">{tech.name}</div>
                      <div className="text-muted extra-small">{tech.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features List */}
        <div className="col-12">
          <div className="bento-card bg-white border p-4">
            <h4 className="fw-bold mb-3 text-dark">Key Features</h4>
            <div className="row g-3">
              <div className="col-md-4">
                <div className="d-flex gap-3">
                  <i className="bi bi-search text-orange fs-4"></i>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Live Search & Filtering</h6>
                    <p className="text-muted small mb-0">
                      Search breeds dynamically by name, temperament tags, or filter by country of origin.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="d-flex gap-3">
                  <i className="bi bi-arrow-left-right text-indigo fs-4"></i>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Breed Comparison Engine</h6>
                    <p className="text-muted small mb-0">
                      Select two breeds to analyze physical traits, lifespan, and temperament metrics side by side.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="d-flex gap-3">
                  <i className="bi bi-bar-chart-line-fill text-success fs-4"></i>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Chart.js Analytics</h6>
                    <p className="text-muted small mb-0">
                      Visual bar charts mapping feline intelligence ratings across cataloged breeds.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Short SDG Section */}
        <div className="col-12">
          <div className="bento-card bg-white border p-4">
            <h5 className="fw-bold text-dark mb-3">
              <i className="bi bi-globe2 me-2 text-primary"></i> Sustainable Development Goals (SDGs) Alignment
            </h5>
            <div className="row g-3">
              <div className="col-md-6">
                <div className="p-3 rounded-4 border" style={{ backgroundColor: '#fff5f5' }}>
                  <span className="sdg-badge sdg-4 mb-2">
                    <i className="bi bi-book-half"></i> SDG 4 – Quality Education
                  </span>
                  <p className="text-muted small mb-0">
                    Making scientific and behavioral information about domestic cat breeds freely and easily accessible for public learning, education, and animal research.
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div className="p-3 rounded-4 border" style={{ backgroundColor: '#f0fdf4' }}>
                  <span className="sdg-badge sdg-15 mb-2">
                    <i className="bi bi-tree-fill"></i> SDG 15 – Life on Land
                  </span>
                  <p className="text-muted small mb-0">
                    Promoting awareness of terrestrial biodiversity, encouraging animal welfare, and supporting responsible domestic pet adoption and care.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
