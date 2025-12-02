import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Loadable from 'react-loadable';
import ProfilePic from './ProfilePic';
import FollowIcon from './icons/FollowIcon';
import UnFollowIcon from './icons/UnFollowIcon';
import Level7Icon from './icons/Level7Icon';
import Level8Icon from './icons/Level8Icon';
import '../componentcss/discussuserinfo.css';

const DeleteDiscussionPopup = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "deletediscussionpopup" */ './popups/DeleteDiscussionPopup'
    ),
  loading: () => null,
  modules: ['./popups/DeleteDiscussionPopup'],
  webpack: () => [require.resolveWeak('./popups/DeleteDiscussionPopup')],
});

function getProfileBadge(leaderboardLevel) {
  switch (parseInt(leaderboardLevel, 10)) {
    case 7:
      return <Level7Icon />;
    case 8:
      return <Level8Icon />;
    default:
      return null;
  }
}

const DiscussionUserInfo = ({
  profilePic,
  displayName,
  userTagLine,
  username,
  alternateUsername = '',
  userWebFullUrl = '',
  isFollowing,
  deleteDiscussion = () => {},
  unFollowUser = () => {},
  followUser = () => {},
  showDeleteDiscussion = true,
  showFollowUnfollowButton = true,
  showLeaderboardBadge = true,
  fullname,
  asLink = true,
  hasBottomBorder = true,
  leaderboardLevel = '1',
  dataNoindex = false,
}) => {
  const { profile, OtpVerified } = useSelector(
    store => store.authenticationReducer
  );
  const isLinkPossible = asLink && alternateUsername.length > 0;
  const LinkTag = isLinkPossible
    ? {
        Component: Link,
        props: { to: `/doctor/${userWebFullUrl}` },
      }
    : {
        Component: 'div',
        props: {},
      };

  function canShowDeleteDiscussion() {
    return showDeleteDiscussion && username === profile.user.username;
  }

  function getRightSideJSX() {
    if (canShowDeleteDiscussion()) {
      return <DeleteDiscussionPopup deleteDiscussion={deleteDiscussion} />;
    }

    if (!showFollowUnfollowButton) {
      return null;
    }

    if (isFollowing) {
      return (
        <Fragment>
          <button
            type="button"
            className="discussion-user-svg-follow"
            onClick={unFollowUser}
          >
            <UnFollowIcon />
          </button>
          <button
            type="button"
            onClick={unFollowUser}
            className="discussion-user-follow hidden-xs"
          >
            Following &nbsp;
            <i className="fa fa-check" aria-hidden="true" />
          </button>
        </Fragment>
      );
    }

    return (
      <Fragment>
        <button
          type="button"
          className="discussion-user-svg-follow"
          onClick={followUser}
        >
          <FollowIcon />
        </button>
        <button
          type="button"
          onClick={followUser}
          className="discussion-user-follow hidden-xs"
        >
          Follow
        </button>
      </Fragment>
    );
  }

  return (
    <div
      className={`discussion-user ${
        hasBottomBorder ? 'discussion-user-border' : 'discussion-user-no-border'
      }`}
    >
      <div className="discussion-user-left">
        <ProfilePic
          name={fullname}
          url={profilePic}
          alternateUsername={alternateUsername}
          userWebFullUrl={userWebFullUrl}
          propsForImageContainer={{
            className: 'user-info-pic',
          }}
          propsForImage={{
            className: 'profile-pic',
            alt: `${displayName}'s profile on Curofy`,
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
          asLink={isLinkPossible}
          dataNoindex={dataNoindex}
        />

        <div className="discussion-user-info">
          <LinkTag.Component
            {...LinkTag.props}
            className="discussion-user-name"
            onClick={e => {
              if (isLinkPossible) {
                e.stopPropagation();
              }
            }}
            dangerouslySetInnerHTML={{
              __html: displayName,
            }}
          />
          {userTagLine.length > 0 && (
            <div className="user-specialty-section">
              {showLeaderboardBadge && getProfileBadge(leaderboardLevel)}
              <p className="discussion-user-specialty">{userTagLine}</p>
            </div>
          )}
        </div>
      </div>

      {OtpVerified && (
        <div className="discussion-user-right">{getRightSideJSX()}</div>
      )}
    </div>
  );
};

export default DiscussionUserInfo;
