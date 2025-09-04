// src/components/BadgeCard.jsx
import React from 'react';
import '../styles/components/badgeCard.scss';

const BadgeCard = ({ badge }) => {
  if (!badge) return null;

  return (
    <div className="badge-card">
      <img src={badge.icon} alt={badge.name} className="badge-icon" />
      <div className="badge-info">
        <h4>{badge.name}</h4>
        <p>{badge.description}</p>
      </div>
    </div>
  );
};

export default BadgeCard;
