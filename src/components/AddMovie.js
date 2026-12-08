import React, { useState } from 'react';
import StarRating from './StarRating';
import getEmbedURL from '../utils/getEmbedURL';

const emptyForm = { title: '', description: '', posterURL: '', trailerURL: '', rating: 0 };

const AddMovie = ({ onAdd }) => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim() || form.rating === 0) {
      setError('Please enter a title, a description and a rating.');
      return;
    }

    // The trailer is optional, but if there is one it must be a YouTube link
    const trailerURL = getEmbedURL(form.trailerURL);
    if (form.trailerURL.trim() && !trailerURL) {
      setError('The trailer must be a valid YouTube link.');
      return;
    }

    onAdd({
      title: form.title.trim(),
      description: form.description.trim(),
      posterURL: form.posterURL.trim(),
      trailerURL,
      rating: form.rating,
    });

    setForm(emptyForm);
    setError('');
    setShowForm(false);
  };

  if (!showForm) {
    return (
      <button className="btn btn-primary" onClick={() => setShowForm(true)}>
        + Add a movie
      </button>
    );
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Add a new movie</h2>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      />
      <textarea
        name="description"
        placeholder="Description"
        rows="3"
        value={form.description}
        onChange={handleChange}
      />
      <input
        name="posterURL"
        placeholder="Poster URL (optional)"
        value={form.posterURL}
        onChange={handleChange}
      />
      <input
        name="trailerURL"
        placeholder="YouTube trailer link (optional)"
        value={form.trailerURL}
        onChange={handleChange}
      />
      <div className="form-rate">
        <span>Rating:</span>
        <StarRating rating={form.rating} onChange={(value) => setForm({ ...form, rating: value })} />
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="form-buttons">
        <button type="submit" className="btn btn-primary">
          Add
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setShowForm(false);
            setError('');
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AddMovie;
