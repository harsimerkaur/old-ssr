import React from 'react';
import { Link } from 'react-router-dom';
import ProfilePic from '../ProfilePic';
import '../../componentcss/startdiscussionmobile.css';

const StartDiscussionMobile = props => {
  const {
    profile_pic,
    name,
    alternate_username,
    user_web_full_url,
  } = props.profile.user;
  return (
    <Link className="start-discussion-mob" to="/postscreen">
      <ProfilePic
        name={name}
        url={profile_pic}
        alternateUsername={alternate_username}
        userWebFullUrl={user_web_full_url}
        propsForImageContainer={{
          className: 'user-info-pic',
        }}
        propsForImage={{
          className: 'user-profile-pic',
          alt: 'Start Discussion User',
        }}
        propsForNameContainer={{
          className: 'user-profile-pic-div-name',
          style: { marginTop: '7px', textAlign: 'center' },
        }}
        propsForName={{
          className: 'user-profile-pic-name',
        }}
        asLink={false}
      />
      <div className="post-case-title">{props.startCaseTitle}</div>
      <img
        src="https://media.curofy.com/685c5c117ef0127f802400f5a27a8ec9.jpg"
        className="cam-pic"
        alt="Post and start a discussion on Curofy"
      />
    </Link>
  );
};

export default StartDiscussionMobile;
