import React from 'react';

// Displays 5 stars. If onChange is given, the stars become clickable.
const StarRating = ({ rating, onChange }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className={`stars ${onChange ? 'clickable' : ''}`}>
      {stars.map((star) => (
        <span
          key={star}
          className={star <= rating ? 'star filled' : 'star'}
          onClick={() => onChange && onChange(star === rating ? 0 : star)}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default StarRating;
