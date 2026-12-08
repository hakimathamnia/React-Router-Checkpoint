import React from 'react';
import StarRating from './StarRating';

const Filter = ({ title, rate, onTitleChange, onRateChange }) => {
  return (
    <div className="filter">
      <input
        type="text"
        className="filter-input"
        placeholder="Search by title..."
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
      />
      <div className="filter-rate">
        <span>Minimum rating:</span>
        <StarRating rating={rate} onChange={onRateChange} />
      </div>
      {(title || rate > 0) && (
        <button
          className="btn btn-secondary"
          onClick={() => {
            onTitleChange('');
            onRateChange(0);
          }}
        >
          Reset
        </button>
      )}
    </div>
  );
};

export default Filter;
