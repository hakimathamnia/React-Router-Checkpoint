import React from 'react';
import { Link } from 'react-router-dom';
import Poster from './Poster';
import StarRating from './StarRating';

// The whole card is a link to the details page of the movie
const MovieCard = ({ movie }) => {
  const { id, title, description, posterURL, rating } = movie;

  return (
    <Link to={`/movie/${id}`} className="movie-card">
      <Poster className="movie-poster" src={posterURL} title={title} />
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        <StarRating rating={rating} />
        <p className="movie-description">{description}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
