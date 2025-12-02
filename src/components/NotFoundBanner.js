import React from 'react';
import '../componentcss/notfoundbanner.css';

const NotFoundBanner = ({ title }) => (
  <div className="no-more-discussion-indicator">
    <h5>{title}</h5>
  </div>
);

export default NotFoundBanner;
