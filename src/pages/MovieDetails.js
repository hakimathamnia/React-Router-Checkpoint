import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Poster from '../components/Poster';
import StarRating from '../components/StarRating';
import NotFound from './NotFound';

const MovieDetails = ({ movies }) => {
  const { id } = useParams();

  // The id in the URL is a string, so we convert it before comparing
  const movie = movies.find((movie) => movie.id === Number(id));

  // Start at the top of the page when the movie opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!movie) {
    return <NotFound message="This movie does not exist." />;
  }

  const { title, description, posterURL, trailerURL, rating } = movie;

  return (
    <div className="details">
      <Link to="/" className="btn btn-secondary">
        ← Back to home
      </Link>

      <div className="details-content">
        <Poster className="details-poster" src={posterURL} title={title} />
        <div>
          <h2 className="details-title">{title}</h2>
          <StarRating rating={rating} />
          <h3>Description</h3>
          <p className="details-description">{description}</p>
        </div>
      </div>

      <h3>Trailer</h3>
      {trailerURL ? (
        <iframe
          className="details-trailer"
          src={trailerURL}
          title={`${title} trailer`}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <p className="no-result">No trailer available for this movie.</p>
      )}
    </div>
  );
};

export default MovieDetails;
