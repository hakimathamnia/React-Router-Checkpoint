import React from 'react';
import MovieList from '../components/MovieList';
import Filter from '../components/Filter';
import AddMovie from '../components/AddMovie';

const Home = ({ movies, titleFilter, rateFilter, onTitleChange, onRateChange, onAdd }) => {
  // Movies that match the title AND have at least the selected rating
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase().trim()) &&
      movie.rating >= rateFilter
  );

  return (
    <>
      <div className="toolbar">
        <Filter
          title={titleFilter}
          rate={rateFilter}
          onTitleChange={onTitleChange}
          onRateChange={onRateChange}
        />
        <AddMovie onAdd={onAdd} />
      </div>

      <p className="count">
        {filteredMovies.length} / {movies.length} movies
      </p>

      <MovieList movies={filteredMovies} />
    </>
  );
};

export default Home;
