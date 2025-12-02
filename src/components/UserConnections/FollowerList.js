import React, { Fragment, useEffect, useReducer } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import DiscussionUserInfo from '../DiscussionUserInfo';
import LoaderPlaceholder from '../LoaderPlaceholder';
import Breadcrumbs from '../basics/Breadcrumbs';
import { BaseWrapper, PageHeader, PageHeading } from './helpers';
import {
  getUserFollowerList,
  followUserExtrasList,
  unfollowUserExtrasList,
} from '../../actions/extras';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { isInViewport, capitalizeWord } from '../../helpers/helperFunctions';

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ '../Feedback'),
  loading: () => null,
  modules: ['../Feedback'],
  webpack: () => [require.resolveWeak('../Feedback')],
});

const initialState = {
  canFetch: true,
  errorMessage: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'FETCHED_RECOMMENDATION_LIST':
      return {
        ...state,
        canFetch: false,
      };
    case 'FETCHED_FOLLOWER_LIST': {
      return {
        ...state,
        canFetch: true,
      };
    }
    case 'USER_FOLLOWER_LIST_ISSUE':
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

const FollowerList = () => {
  const { OtpVerified, grantedAccess, profile } = useSelector(
    store => store.authenticationReducer
  );
  const { userFollowerList } = useSelector(store => store.extrasReducer);
  const dispatch = useDispatch();

  const isMobileViewport = useIsMobile();

  const [state, redDispatch] = useReducer(reducer, initialState);
  const { canFetch, errorMessage } = state;

  const {
    isLoading: showLoader,
    hasNoData,
    connections,
    recommendations,
    page,
  } = userFollowerList;

  const {
    display_name: displayName,
    alternate_username: alternateUsername,
  } = profile.user;

  let areDataToRender = false;
  let listingUsers = [];
  let viewType = '';
  if (page > 0) {
    areDataToRender = connections.length > 0;
    listingUsers = connections;
    viewType = 'followers';
  } else if (connections.length === 0) {
    areDataToRender = recommendations.length > 0;
    listingUsers = recommendations;
    viewType = 'recommendations';
  } else {
    areDataToRender = true;
    viewType = 'followers';
  }

  const pageHeading = `Your ${capitalizeWord(viewType)}`;

  useEffect(() => {
    // data not present
    if (hasNoData && showLoader === false) {
      redDispatch({
        type: 'USER_FOLLOWER_LIST_ISSUE',
        payload: 'Not able to fetch data',
      });
    }
    // data present
    if (hasNoData === false && showLoader === false) {
      if (recommendations.length > 0) {
        redDispatch({
          type: 'FETCHED_RECOMMENDATION_LIST',
        });
      } else if (connections.length > 0) {
        redDispatch({
          type: 'FETCHED_FOLLOWER_LIST',
        });
      }
    }
  }, [hasNoData, showLoader]);

  function getUsers(isInitial) {
    if (state.canFetch) {
      redDispatch({ type: 'TOGGLE_API_CALL' });
      dispatch(getUserFollowerList(isInitial));
    }
  }

  useScrollFetch(getUsers, canFetch);

  useEffect(() => {
    if (grantedAccess) {
      getUsers(true);
    } else {
      redDispatch({
        type: 'USER_FOLLOWER_LIST_ISSUE',
        payload: 'Your Account Is To Be Verified To Perform This Action!',
      });
    }
  }, []);

  function followUser(username) {
    dispatch(
      followUserExtrasList(
        {
          uname: username,
        },
        viewType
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
        viewType
      )
    );
  }

  function isInitialLoad() {
    if (page === 0) {
      return showLoader;
    }
    return false;
  }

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
        {listingUsers.length > 0 && (
          <BaseWrapper>
            {listingUsers.map((user, index) => (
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
                hasBottomBorder={index !== listingUsers.length - 1}
                asLink={viewType === 'followers'}
              />
            ))}
          </BaseWrapper>
        )}
        {showLoader && <LoaderPlaceholder />}
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {OtpVerified && !isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default FollowerList;
