import React, { Fragment, useEffect, useReducer } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import DiscussionUserInfo from '../DiscussionUserInfo';
import LoaderPlaceholder from '../LoaderPlaceholder';
import Breadcrumbs from '../basics/Breadcrumbs';
import LinkedButton from '../basics/LinkedButton';
import { BaseWrapper, PageHeader, PageHeading } from './helpers';
import { airBnbColor } from '../../styled/variables';
import {
  getUserFollowingList,
  followUserExtrasList,
  unfollowUserExtrasList,
} from '../../actions/extras';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { isInViewport } from '../../helpers/helperFunctions';

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ '../Feedback'),
  loading: () => null,
  modules: ['../Feedback'],
  webpack: () => [require.resolveWeak('../Feedback')],
});

const NoUsersWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const NoUsersSubHeading = styled.h4`
  color: ${airBnbColor};
  margin: 0;
  margin-bottom: 16px;
`;

const initialState = {
  canFetch: true,
  errorMessage: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'FETCHED_FOLLOWING_LIST': {
      return {
        ...state,
        canFetch: true,
      };
    }
    case 'USER_FOLLOWING_LIST_ISSUE':
      return {
        ...state,
        canFetch: false,
        errorMessage: action.payload,
      };
    case 'TOGGLE_API_CALL':
      return {
        ...state,
        canFetch: false,
      };
    default:
      return state;
  }
}

function useScrollFetch(getUsers, canFetch) {
  function handleFetch() {
    const allUsersDisplayed = document.getElementsByClassName(
      'discussion-user-info'
    );
    if (allUsersDisplayed.length > 0) {
      const lastUserDisplayed = allUsersDisplayed[allUsersDisplayed.length - 2];
      if (isInViewport(lastUserDisplayed)) {
        getUsers(false);
      }
    }
  }
  useEffect(() => {
    window.addEventListener('scroll', handleFetch);
    return () => {
      window.removeEventListener('scroll', handleFetch);
    };
  }, [canFetch]);
}

const FollowingList = () => {
  const { OtpVerified, grantedAccess, profile } = useSelector(
    store => store.authenticationReducer
  );
  const { userFollowingList } = useSelector(store => store.extrasReducer);
  const dispatch = useDispatch();

  const isMobileViewport = useIsMobile();

  const [state, redDispatch] = useReducer(reducer, initialState);
  const { canFetch, errorMessage } = state;

  const {
    isLoading: showLoader,
    hasNoData,
    connections,
    page,
  } = userFollowingList;

  function getUsers(isInitial) {
    if (canFetch) {
      redDispatch({ type: 'TOGGLE_API_CALL' });
      dispatch(getUserFollowingList(isInitial));
    }
  }

  useScrollFetch(getUsers, canFetch);

  useEffect(() => {
    if (grantedAccess) {
      getUsers(true);
    } else {
      redDispatch({
        type: 'USER_FOLLOWING_LIST_ISSUE',
        payload: 'Your Account Is To Be Verified To Perform This Action!',
      });
    }
  }, []);

  useEffect(() => {
    // data not present
    if (hasNoData && showLoader === false) {
      redDispatch({
        type: 'USER_FOLLOWING_LIST_ISSUE',
        payload: 'Not able to fetch data',
      });
    }
    // data present
    if (hasNoData === false && showLoader === false) {
      if (connections.length > 0) {
        redDispatch({
          type: 'FETCHED_FOLLOWING_LIST',
        });
      }
    }
  }, [hasNoData, showLoader]);

  function followUser(username) {
    dispatch(
      followUserExtrasList(
        {
          uname: username,
        },
        'following'
      )
    );
  }

  function unFollowUser(username) {
    dispatch(
      unfollowUserExtrasList(
        {
          username1: profile.user.username,
          username2: username,
        },
        'following'
      )
    );
  }

  function isInitialLoad() {
    if (page === 0) {
      return showLoader;
    }
    return false;
  }

  const {
    display_name: displayName,
    alternate_username: alternateUsername,
  } = profile.user;
  const pageHeading = 'People you follow';
  const hasError = errorMessage.length > 0;

  const areDataToRender = connections.length > 0;

  function getNavigationLinks() {
    const navigationLinks = [
      {
        name: displayName,
        route: `/${alternateUsername}`,
      },
    ];
    if (areDataToRender) {
      navigationLinks.push({
        name: pageHeading,
        route: `/${alternateUsername}/followers`,
      });
    }
    return navigationLinks;
  }

  return (
    <Fragment>
      <Helmet>
        <meta charSet="UTF-8" />
        <title>{pageHeading}</title>
        <meta property="og:title" content={pageHeading} />
      </Helmet>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        {!isInitialLoad() && (
          <PageHeader>
            {areDataToRender ? (
              <Fragment>
                <PageHeading>{pageHeading}</PageHeading>
                <Breadcrumbs
                  navigationLinks={getNavigationLinks()}
                  source="doctors-listing-breadcrumb"
                />
              </Fragment>
            ) : (
              <PageHeading>{errorMessage}</PageHeading>
            )}
          </PageHeader>
        )}
        {areDataToRender && (
          <BaseWrapper>
            {connections.map((user, index) => (
              <DiscussionUserInfo
                key={user.username}
                profilePic={user.image}
                displayName={user.name}
                fullname={user.fullname}
                userTagLine={user.specialty}
                username={user.username}
                alternateUsername={user.alternate_username}
                userWebFullUrl={user.user_web_full_url}
                isFollowing={user.is_following}
                leaderboardLevel={user.leaderboard_level}
                followUser={() => followUser(user.username)}
                unFollowUser={() => unFollowUser(user.username)}
                showDeleteDiscussion={false}
                hasBottomBorder={index !== connections.length - 1}
              />
            ))}
          </BaseWrapper>
        )}
        {connections.length === 0 &&
          showLoader === false &&
          hasError === false && (
            <NoUsersWrapper>
              <PageHeading>You have not followed anyone yet</PageHeading>
              <NoUsersSubHeading>
                Explore friends from your college
              </NoUsersSubHeading>
              <LinkedButton to="/college-friends" buttonStyle="background">
                Find College Friend
              </LinkedButton>
            </NoUsersWrapper>
          )}
        {showLoader && <LoaderPlaceholder />}
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {OtpVerified && !isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default FollowingList;
