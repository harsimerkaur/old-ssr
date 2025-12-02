import React from 'react';
import { Link } from 'react-router-dom';
import { formLinkFromSpecialtyCity } from './helpers';
import '../../componentcss/userprofilesuggestedusers.css';
import '../../stylesheets/rightsidelistings.scss';

const RightSideListings = ({
  data,
  view_title: viewTitle,
  source = 'sidebar',
}) => {
  if (data.length === 0) {
    return null;
  }
  return (
    <div className="user-profile-suggested-users right-side-listings">
      <p className="suggested-users-people-also-viewed">{viewTitle}</p>
      {data.map(({ name, route }) => (
        <Link
          to={{
            pathname: formLinkFromSpecialtyCity(route),
            state: { ...route, source },
          }}
          key={name}
          title={name}
          className="right-side-listing-link"
        >
          {name}
        </Link>
      ))}
    </div>
  );
};

export default RightSideListings;
