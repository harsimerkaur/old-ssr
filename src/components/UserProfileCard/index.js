import React, { Fragment, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import LoaderPlaceholder from '../LoaderPlaceholder';
import RightMostSideLoading from '../RightMostSideLoading';
import NotFoundBanner from '../NotFoundBanner';
import UserProfileRightSide from '../UserProfileRightSide';
import RightSideListings from '../CitySpecialty/RightSideListings';
import UserDataLoader from './UserDataLoader';
import { PageNotFound } from '../../routes/lazy';
import { useUpdateStylesForFixedButton } from './helpers';
import { Mixpanel } from '../../mixpanel';
import {
  getUserProfileData,
  setDiscussionAction,
} from '../../actions/discussion';
import '../../componentcss/userprofilecard.css';

const UserProfileCard = ({ match }) => {
  useUpdateStylesForFixedButton();
  const [userDetailsNotFound, setDetailsNotFound] = useState(false);
  const {
    alternate_username: alternateUsername,
    user_web_full_url: userWebFullUrl,
  } = match.params;
  const dispatch = useDispatch();
  let doctorUsername = alternateUsername;
  if (userWebFullUrl) {
    const userWebFullUrlArray = userWebFullUrl.split('-');
    doctorUsername = userWebFullUrlArray[userWebFullUrlArray.length - 1];
  }
  const isValidName = doctorUsername.startsWith('dr');

  const {
    actionType: dActionType,
    userDetailsHash,
    userSuggestionHash,
  } = useSelector(store => store.discussionReducer);

  const userDetails = userDetailsHash[doctorUsername] || {};
  const suggestionsData = userSuggestionHash[doctorUsername] || {};

  const isUserDetailsLoading = Object.keys(userDetails).length === 0;
  const isSuggestionsLoading = Object.keys(suggestionsData).length === 0;

  function fetchUserProfileData() {
    setDetailsNotFound(false);
    dispatch(getUserProfileData(userWebFullUrl));
  }

  useEffect(() => {
    Mixpanel.track('WebProfileUser', {
      action: 'shown',
    });
    if (isValidName && userDetailsNotFound === false && isUserDetailsLoading) {
      fetchUserProfileData();
    }
  }, [doctorUsername]);

  useEffect(() => {
    if (dActionType === 'FETCHED_USER_DETAIL') {
      dispatch(setDiscussionAction());
    }
    if (dActionType === 'USER_NOT_FOUND') {
      dispatch(setDiscussionAction());
      setDetailsNotFound(true);
    }
  }, [dActionType]);

  if (isValidName === false) {
    return <PageNotFound />;
  }

  if (userDetailsNotFound) {
    return (
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        <NotFoundBanner title="User Does Not Exists!!" />
      </div>
    );
  }

  return (
    <Fragment>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        {isUserDetailsLoading ? (
          <LoaderPlaceholder />
        ) : (
          <UserDataLoader userDetails={userDetails} />
        )}
      </div>
      <div className="col-xs-12 col-sm-12 col-md-4 col-lg-4 discussion-suggested">
        {isSuggestionsLoading ? (
          <div className="hidden-xs">
            <RightMostSideLoading />
          </div>
        ) : (
          <Fragment>
            <UserProfileRightSide
              followersDetails={{
                view_title: 'Recent Connections',
                data: suggestionsData.followersDetails,
              }}
              suggestions={{
                view_title: 'People also viewed',
                data: suggestionsData.suggestions,
              }}
            />
            <RightSideListings
              {...suggestionsData.citiesForSpecialty}
              source="profile-page-sidebar"
            />
          </Fragment>
        )}
      </div>
    </Fragment>
  );
};

export default UserProfileCard;
