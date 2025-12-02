import React from 'react';
import { useDispatch } from 'react-redux';
import ProfilePic from '../ProfilePic';
import PenIcon from '../icons/PenIcon';
import { toggleStartDiscussion } from '../../actions/extras';

const StartDiscussionWebNotStarted = ({ profile, startCaseTitle }) => {
  const dispatch = useDispatch();
  function showStartDiscussion() {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
    dispatch(toggleStartDiscussion(true));
  }

  const {
    profile_pic: profilePic,
    name,
    alternate_username: alternateUsername,
    user_web_full_url: userWebFullUrl,
  } = profile.user;

  return (
    <div
      className="post-web-v2 margin-top-web-v2 hidden-xs"
      onClick={showStartDiscussion}
      role="presentation"
    >
      <div>
        <p className="post-case-text-v2">
          <PenIcon /> Start a case discussion
        </p>
      </div>
      <div className="post-discussion-v2 discuss_flex-v2">
        <ProfilePic
          name={name}
          url={profilePic}
          alternateUsername={alternateUsername}
          userWebFullUrl={userWebFullUrl}
          propsForImageContainer={{
            className: 'user-info-pic',
          }}
          propsForImage={{
            className: 'profile-pic',
            alt: 'Start Discussion User',
            style: { marginTop: '7px', marginBottom: '7px' },
          }}
          propsForNameContainer={{
            className: 'user-info-pic',
          }}
          propsForName={{
            className: 'profile-pic',
            style: {
              marginTop: '7px',
              marginBottom: '7px',
              fontSize: '20px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color: 'white',
            },
          }}
          commonProps={{
            onClick: e => e.preventDefault(),
          }}
          asLink={false}
        />
        <div className="share-a-case-v2">{startCaseTitle}</div>
      </div>
    </div>
  );
};

export default StartDiscussionWebNotStarted;
