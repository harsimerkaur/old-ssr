import React from 'react';
import { Link } from 'react-router-dom';
import ViewedGuy from '../icons/ViewedGuy';
import '../../componentcss/meprofileviews.css';

const MeProfileViews = () => {
  return (
    <div className="me-profile-views">
      <Link
        to={{
          pathname: '/profileviews',
          state: {
            source: 'me-screen',
          },
        }}
        className="me-profile-views-button"
      >
        <ViewedGuy />
        Profile Views
      </Link>
    </div>
  );
};

export default MeProfileViews;
