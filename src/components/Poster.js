import React from 'react';

const DEFAULT_POSTER = '/posters/default.svg';

// Movie poster, with a default image if the URL is empty or broken
const Poster = ({ src, title, className }) => {
  return (
    <img
      className={className}
      src={src || DEFAULT_POSTER}
      alt={title}
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = DEFAULT_POSTER;
      }}
    />
  );
};

export default Poster;
