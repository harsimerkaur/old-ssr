import React from 'react';
import UserProfileSection from './UserProfileSection';
import UserHistorySection from './UserHistorySection';
import UserLanguageSection from './UserLanguageSection';
import UserDetailsCardRight from './UserDetailsCardRight';
import '../../stylesheets/userdetailscard.scss';

const UserDetailsCard = props => {
  return (
    <div className="user-details-card-wrapper">
      <div className="user-details-card-upper">
        <div className="user-details-card-left-side">
          <UserProfileSection {...props} />
        </div>
        <div className="user-details-card-right-side">
          <UserDetailsCardRight {...props} />
        </div>
      </div>
      <UserHistorySection {...props} />
      <div className="user-details-card-lower">
        <UserLanguageSection {...props} />
      </div>
    </div>
  );
};

export default UserDetailsCard;
