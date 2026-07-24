import React from 'react';

export default function StatisticsCard({ icon, title, value, subtitle, iconBg = '#fff7ed', iconColor = '#ea580c' }) {
  return (
    <div className="bento-card bento-card-hover h-100 d-flex align-items-center">
      <div
        className="stat-icon-wrapper me-3 flex-shrink-0"
        style={{ backgroundColor: iconBg, color: iconColor }}
      >
        <i className={`bi ${icon}`}></i>
      </div>
      <div>
        <div className="text-muted small fw-medium text-uppercase">{title}</div>
        <div className="h3 fw-bold mb-0 text-dark">{value}</div>
        {subtitle && <div className="text-muted small mt-1">{subtitle}</div>}
      </div>
    </div>
  );
}
