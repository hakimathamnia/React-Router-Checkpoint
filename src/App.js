import React, { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import initialMovies from './data/movies';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import NotFound from './pages/NotFound';
import './App.css';

function App() {
  // The state stays in App, so the movies and the filters are kept
  // when we go from one page to another
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState('');
  const [rateFilter, setRateFilter] = useState(0);

  const addMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: Date.now() }]);
  };

  return (
    <div className="App">
      <header className="header">
        <h1>
          <Link to="/">
            🎬 My <span>Movie</span> App
          </Link>
        </h1>
        <p>My favorite movies and TV shows</p>
      </header>

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                movies={movies}
                titleFilter={titleFilter}
                rateFilter={rateFilter}
                onTitleChange={setTitleFilter}
                onRateChange={setRateFilter}
                onAdd={addMovie}
              />
            }
          />
          <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
