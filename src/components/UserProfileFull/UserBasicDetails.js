/* eslint-disable react/jsx-indent */
import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useSelector } from 'react-redux';
import ProfilePic from '../ProfilePic';
import BookAppointment from '../BookAppointment';
import UserDetailsFollowShare from './UserDetailsFollowShare';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { getProfileBadge } from './helpers';
import { formLinkFromSpecialtyCity } from '../CitySpecialty/helpers';
import '../../componentcss/userbasicdetails.css';

const UserBasicDetails = ({ details }) => {
  const isMobileViewport = useIsMobile();
  const { OtpVerified, profile } = useSelector(
    store => store.authenticationReducer
  );

  const hasAccess = details.cross_tab_shown; // Used for show/hide book appointment button.
  const classNameForDisplayHeight = hasAccess ? 'image-heightened' : '';
  const specialtyCityLink = details.specialty_city_link;
  const { share_info: shareInfo = {} } = details;
  const {
    profile_pic_web: profilePicWeb,
    display_name: displayName,
    alternate_username: alternateUsername,
    speciality,
    locality,
    username,
    user_title: userTitle,
    user_web_full_url: userWebFullUrl,
  } = details.user;

  const structuredJSON = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    // dateCreated: '2024-12-23T12:34:00-05:00',
    // dateModified: '2024-12-26T14:53:00-05:00',
    mainEntity: {
      '@type': 'Person',
      name: displayName,
      alternateName: alternateUsername,
      identifier: username,
      image:
        profilePicWeb === 'no image'
          ? 'https://media.curofy.com/f7ee8278f3be05de3728cc9d8e2e02df_1.jpg'
          : profilePicWeb,
    },
    about: `This is the profile page of ${displayName}, a pulmonology specialist.`,
    relatedLink: 'https://curofy.com',
  };

  return (
    <Fragment>
      <Helmet>
        <meta
          property="og:image"
          content={
            profilePicWeb === 'no image'
              ? 'https://media.curofy.com/f7ee8278f3be05de3728cc9d8e2e02df_1.jpg'
              : profilePicWeb
          }
        />
        <script className="structured-data-list" type="application/ld+json">
          {JSON.stringify(structuredJSON)}
        </script>
      </Helmet>

      <div>
        <div className="dr-details-section clearfix">
          <div className="dr-bio">
            <div className="dr-img-main">
              <ProfilePic
                name={displayName}
                url={
                  profilePicWeb === 'no image'
                    ? 'https://media.curofy.com/f7ee8278f3be05de3728cc9d8e2e02df_1.jpg' // default image url, in case of no image available.
                    : profilePicWeb
                }
                alternateUsername={alternateUsername}
                userWebFullUrl={userWebFullUrl}
                propsForImageContainer={{
                  className: 'user-info-pic',
                  itemScope: true,
                  itemType: 'https://schema.org/WebPage',
                }}
                propsForImage={{
                  className: `web-dr-img ${classNameForDisplayHeight}`,
                  alt: displayName,
                  itemProp: 'primaryImageOfPage',
                }}
                propsForNameContainer={{
                  className: 'user-info-pic-name',
                }}
                propsForName={{
                  className: `profile-pic-option-name ${classNameForDisplayHeight}`,
                }}
                commonProps={{
                  onClick: e => e.preventDefault(),
                }}
              />
            </div>

            <div className="dr-details">
              <h1 className="dr-name">{displayName}</h1>
              <Link
                to={{
                  pathname: formLinkFromSpecialtyCity(specialtyCityLink.route),
                  state: { ...specialtyCityLink.route, source: 'user-profile' },
                }}
                title={specialtyCityLink.title}
                className="specialty-city-linkings"
              >
                <span className="dr-details-text dr-details-specialty">
                  {speciality}
                </span>
                <span className="dr-details-text dr-details-locality">
                  {locality}
                </span>
              </Link>
              <div className="user-leaderboard-stats">
                <div className="user-specialty">
                  <p className="dr-details-text dr-details-leaderboard-rank">
                    {details.leaderboard_rank}
                  </p>
                </div>
                <div className="user-leaderboard-badge">
                  {getProfileBadge(details.leaderboard_level)}
                </div>
              </div>

              {!isMobileViewport && (
                <BookAppointment
                  doctorsName={displayName}
                  doctorsUsername={username}
                  hasAccess={hasAccess}
                  showDesktop={!isMobileViewport}
                />
              )}
            </div>
            <UserDetailsFollowShare
              viewedUsername={username}
              userTitle={userTitle}
              displayName={displayName}
              isFollowing={details.is_following}
              shareInfo={shareInfo}
            />
          </div>
        </div>

        <div className="dr-case-nos clearfix">
          <div className="col-xs-3 col-sm-3 col-md-3 col-lg-3 nopadding">
            <div className="no-block">
              {/* if user is logged in and he is viewing his own profile, then he can see the followers list */}
              {OtpVerified &&
              alternateUsername === profile.user.alternate_username ? (
                <Link to={`/${details.alternate_username}/followers`}>
                  <p className="no-text">{details.followers}</p>
                  <p className="no-head-text">Followers</p>
                </Link>
              ) : (
                <Fragment>
                  <p className="no-text">{details.followers}</p>
                  <p className="no-head-text">Followers</p>
                </Fragment>
              )}
            </div>
          </div>

          <div className="col-xs-3 col-sm-3 col-md-3 col-lg-3 nopadding">
            <div className="no-block">
              {OtpVerified &&
              alternateUsername === profile.user.alternate_username ? (
                <Link to={`/${details.alternate_username}/following`}>
                  <p className="no-text">{details.following}</p>
                  <p className="no-head-text">Following</p>
                </Link>
              ) : (
                <Fragment>
                  <p className="no-text">{details.following}</p>
                  <p className="no-head-text">Following</p>
                </Fragment>
              )}
            </div>
          </div>

          <div className="col-xs-3 col-sm-3 col-md-3 col-lg-3 nopadding">
            {details.case_posted > 0 ? (
              <Link to={`/${details.alternate_username}/cases`}>
                <div className="no-block">
                  <p className="no-text">{details.case_posted}</p>
                  <p className="no-head-text">Cases</p>
                </div>
              </Link>
            ) : (
              <div className="no-block">
                <p className="no-text">{details.case_posted}</p>
                <p className="no-head-text">Cases</p>
              </div>
            )}
          </div>

          <div className="col-xs-3 col-sm-3 col-md-3 col-lg-3 nopadding">
            <div className="no-block">
              <p className="no-text">{details.answer_given}</p>
              <p className="no-head-text">Answers</p>
            </div>
          </div>
        </div>

        {details.summary && (
          <div className="dr-detail-bio" style={{ paddingBottom: '0' }}>
            <div
              className="dr-exp-text-block"
              style={{ paddingBottom: '10px' }}
            >
              <p className="dr-exp-text">{details.summary}</p>
            </div>
          </div>
        )}

        {details.current_hospital && (
          <div className="dr-detail-bio">
            <div className="dr-exp-container">
              <img
                src="https://media.curofy.com/959306c183f689eef474b69a1350d83b.jpg"
                className="exp-icon"
                alt={`Experience for ${displayName} as ${details.current_hospital_designation} at ${details.current_hospital}`}
              />
              <div>
                <p className="recent-exp-hospital">
                  {details.current_hospital}
                </p>
                <p className="dr-post">
                  {details.current_hospital_designation}
                </p>
                <p className="dr-post">{details.current_hospital_city}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default UserBasicDetails;
