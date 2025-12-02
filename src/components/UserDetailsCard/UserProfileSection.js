import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import ProfilePic from '../ProfilePic';
import '../../stylesheets/userprofilesection.scss';

const UserProfileSection = ({
  asLink = true,
  fullname,
  profilePic,
  alternateUsername,
  displayName,
  userTagLine,
  recommendation,
  userWebFullUrl,
}) => {
  const LinkTag = asLink ? Link : 'div';
  return (
    <Fragment>
      <div className="user-profile-section-left">
        <ProfilePic
          name={fullname}
          url={profilePic}
          alternateUsername={alternateUsername}
          userWebFullUrl={userWebFullUrl}
          propsForImageContainer={{
            className: 'user-profile-info-pic',
          }}
          propsForImage={{
            className: 'profile-pic',
            alt: `${displayName}'s profile on Curofy`,
          }}
          propsForNameContainer={{
            className: 'user-profile-info-pic-name',
          }}
          propsForName={{
            className: 'profile-pic-option-name',
          }}
          commonProps={{
            onClick: e => e.stopPropagation(),
          }}
          asLink={asLink}
        />
      </div>
      <div className="user-profile-section-right">
        <div className="user-profile-section-info">
          <h2>
            <LinkTag
              to={`/doctor/${userWebFullUrl}`}
              className="user-profile-section-name"
              onClick={e => {
                if (asLink) {
                  e.stopPropagation();
                }
              }}
              dangerouslySetInnerHTML={{
                __html: displayName,
              }}
            />
          </h2>
          <div className="user-profile-section-extra-info">
            {userTagLine.length > 0 && (
              <div className="user-profile-section-specialty">
                {userTagLine}
              </div>
            )}
            {recommendation > 0 && (
              <div className="user-profile-section-recommendations">
                {recommendation} Recommendation{recommendation > 1 ? 's' : ''}
              </div>
            )}
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default UserProfileSection;
