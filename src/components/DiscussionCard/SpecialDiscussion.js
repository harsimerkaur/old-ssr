import React from 'react';
import '../../componentcss/specialdiscussion.css';

const SpecialDiscussion = ({ specialText }) => (
  <div className="discussion-special-text-container">
    <div className="discussion-special-text-icon" />
    <div className="discussion-special-text">{specialText}</div>
  </div>
);

export default SpecialDiscussion;
