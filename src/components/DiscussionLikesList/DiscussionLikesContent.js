import React, { Fragment, useEffect, useReducer } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PopulateDiscussionLoader from '../PopulateDiscussionLoader';
import DiscussionUserInfo from '../DiscussionUserInfo';
import Empty from '../icons/Empty';
import { getDiscussionLikesList } from '../../actions/discussion';
import { isInViewport } from '../../helpers/helperFunctions';
import { DEFAULT_DISCUSSION_LIKERS } from '../../constants/AppConstants';

const initialState = {
  canFetch: true,
  errorMessage: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_API_CALL':
      return {
        ...state,
        canFetch: false,
      };
    case 'FETCHED_LIST':
      return {
        ...state,
        canFetch: action.payload,
      };
    case 'CANT_FETCH_LIST':
      return {
        ...state,
        errorMessage: action.payload,
      };
    default:
      return state;
  }
}

function useScrollFetch(fetchLikesList, canFetch) {
  function handleFetch() {
    const allUsersDisplayed = document.querySelectorAll(
      '.discussion-likes-list-content .discussion-user'
    );
    if (allUsersDisplayed.length > 0) {
      const lastUserDisplayed = allUsersDisplayed[allUsersDisplayed.length - 1];
      if (isInViewport(lastUserDisplayed)) {
        fetchLikesList(false);
      }
    }
  }
  useEffect(() => {
    document
      .querySelector('.modal-body')
      .addEventListener('scroll', handleFetch);
    return () => {
      document
        .querySelector('.modal-body')
        .removeEventListener('scroll', handleFetch);
    };
  }, [canFetch]);
}

const DiscussionLikesContent = ({ discussionId }) => {
  const [state, redDispatch] = useReducer(reducer, initialState);

  const { canFetch, errorMessage } = state;

  const { discussionHash } = useSelector(store => store.discussionReducer);

  const { likedUsers = DEFAULT_DISCUSSION_LIKERS } = discussionHash[
    discussionId
  ];

  const { isLoading: showLoader, hasLoadedAll, list } = likedUsers;

  const dispatch = useDispatch();

  function fetchLikesList(isFirstCall) {
    if (canFetch) {
      redDispatch({ type: 'TOGGLE_API_CALL' });
      dispatch(getDiscussionLikesList(discussionId, isFirstCall));
    }
  }

  useEffect(() => {
    const hasNoData = list.length === 0;
    // data not present
    if (hasNoData && showLoader === false) {
      redDispatch({
        type: 'CANT_FETCH_LIST',
        payload: 'Not able to fetch data',
      });
    }
    // data present
    if (hasNoData === false && showLoader === false) {
      redDispatch({
        type: 'FETCHED_LIST',
        payload: !hasLoadedAll,
      });
    }
  }, [hasLoadedAll, showLoader]);

  useScrollFetch(fetchLikesList, canFetch);

  useEffect(() => {
    fetchLikesList(true);
  }, []);

  return (
    <Fragment>
      {errorMessage.length > 0 && (
        <Empty title="No likes" subtitle="Be the first one to like this case" />
      )}
      {list.map((user, index) => {
        const userTagLine =
          user._specialty === null ? '' : user._specialty.name;
        return (
          <DiscussionUserInfo
            key={user.username}
            profilePic={user.image}
            displayName={user.display_name}
            userTagLine={userTagLine}
            username={user.username}
            alternateUsername={user.alternate_username}
            userWebFullUrl={user.user_web_full_url}
            leaderboardLevel={user.leaderboard_level}
            showFollowUnfollowButton={false}
            showDeleteDiscussion={false}
            fullname={user.fullname}
            hasBottomBorder={index !== list.length - 1}
          />
        );
      })}
      {showLoader && <PopulateDiscussionLoader />}
    </Fragment>
  );
};

export default DiscussionLikesContent;
