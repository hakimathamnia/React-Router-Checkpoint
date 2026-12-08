import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = ({ message = 'This page does not exist.' }) => {
  return (
    <div className="no-result">
      <h2>Oops!</h2>
      <p>{message}</p>
      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
    </div>
  );
};

export default NotFound;
