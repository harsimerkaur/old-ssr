import React from 'react';
import UserFollowersDetails from './UserFollowersDetails';
import UserProfileSuggestedUsers from './UserProfileSuggestedUsers';
import '../../componentcss/userprofilerightside.css';

const UserProfileRightSide = ({ followersDetails, suggestions }) => (
  <div className="user-profile-right-side">
    {suggestions.data.length > 0 && (
      <UserProfileSuggestedUsers {...suggestions} />
    )}
    {followersDetails.data.length > 0 && (
      <UserFollowersDetails {...followersDetails} />
    )}
  </div>
);

export default UserProfileRightSide;
