import React from 'react';
import { Link } from 'react-router-dom';
import PersonEmpty from '../icons/PersonEmpty';

const EmptyResults = () => (
  <div className="city-specialty-empty-component">
    <h1>No Search Results</h1>
    <h3>
      Your search didn't find any search results. Find out{' '}
      <Link to="/home">here</Link>
    </h3>
    <PersonEmpty
      title="No Doctors"
      subtitle="Your search didn't find any doctors."
    />
  </div>
);

export default EmptyResults;
