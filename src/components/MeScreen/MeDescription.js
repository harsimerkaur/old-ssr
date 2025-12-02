import React from 'react';
import ProfilePic from '../ProfilePic';
import '../../componentcss/medetails.css';

const MeDescription = ({
  alternate_username,
  name,
  display_name,
  profile_pic,
  specialty,
  locality,
  leaderboard_score,
  leaderboard_level,
  leaderboard_rank,
}) => {
  return (
    <div className="me-description">
      <div className="me-pic">
        <ProfilePic
          name={name}
          url={profile_pic}
          alternateUsername={alternate_username}
          propsForImageContainer={{
            className: 'user-profile-pic-div',
          }}
          propsForImage={{
            className: 'profile-pic',
            alt: 'MoreTab User Picture',
          }}
          propsForNameContainer={{
            className: 'user-profile-pic-div-name',
          }}
          propsForName={{
            className: 'user-profile-pic-name',
          }}
        />
      </div>
      <div className="me-details">
        <span className="me-name">{name}</span>
        <div className="me-specialty-locality">
          <span className="me-specialty">{specialty}</span>
          <span className="me-locality">{locality}</span>
        </div>
        <div className="me-leaderboard">
          <div className="me-leaderboard-level">{leaderboard_level}</div>
          <div className="me-other-leaderboard-details">
            <span className="me-leaderboard-score">
              Score: {leaderboard_score}
            </span>
            <span className="me-leaderboard-rank">{leaderboard_rank}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeDescription;
