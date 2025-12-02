import React from 'react';

const UserDetailsCardRight = ({ locality, followersCount }) => {
  return (
    <div className="user-details-card-right-side">
      <div className="user-details-card-locality">{locality}</div>
      {followersCount > 0 && (
        <div className="user-details-card-followers">
          {followersCount} follower{followersCount > 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
};

export default UserDetailsCardRight;
