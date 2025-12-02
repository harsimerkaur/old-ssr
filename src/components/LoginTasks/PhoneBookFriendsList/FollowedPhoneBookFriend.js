import React from 'react';
import styled from 'styled-components';
import ProfilePic from '../../ProfilePic';

const FollowedUser = styled.div`
  display: flex;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  margin-bottom: 16px;
  width: 100%;
  margin-right: -100%;
  will-change: transform;
`;

const FollowedPhoneBookFriend = ({
  name,
  image,
  alternate_username: alternateUsername,
  user_web_full_url: userWebFullUrl,
}) => (
  <FollowedUser className="phonebook-followed-user">
    <ProfilePic
      name={name}
      url={image}
      alternateUsername={alternateUsername}
      userWebFullUrl={userWebFullUrl}
      propsForImageContainer={{
        className: 'user-info-pic',
      }}
      propsForImage={{
        className: 'profile-pic',
        alt: 'Discussion User Author',
      }}
      propsForNameContainer={{
        className: 'user-info-pic-name',
      }}
      propsForName={{
        className: 'profile-pic-option-name',
      }}
      commonProps={{
        onClick: e => e.stopPropagation(),
      }}
    />
    <div className="discussion-user-name">Started following {name}</div>
  </FollowedUser>
);

export default FollowedPhoneBookFriend;
