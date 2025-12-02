import React, { Fragment, useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import LoaderPlaceholder from './LoaderPlaceholder';
import InfiniteScroller from '../InfiniteScroller';
import PopulateDiscussionLoader from '../PopulateDiscussionLoader';
import StartDiscussionFab from '../StartDiscussionFab';
import AdditionalFiltersView from '../AdditionalFiltersView';
import NotFoundBanner from '../NotFoundBanner';
import discussionsView from './helpers';
import {
  discussionFetchLogic,
  handleFeedScrolling,
  resetDiscussionActionType,
} from '../../actions/discussion';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/populatediscussion.css';
import { DISCUSSION_FEED_TYPE } from '../../constants/AppConstants';

const PopulateDiscussion = ({
  asFeed = true,
  filterPage = '',
  source = 'direct',
  fetchDiscussions = () => {},
  showAdditionalFilters = false,
  diseaseParam,
  loadFeedOnMount = true,
  diseaseTitle,
  discussionFeedType = DISCUSSION_FEED_TYPE.DISCUSSIONS,
  noMoreDiscussionsText = 'No More Discussions to show',
}) => {
  const [hasMoreData, setHasMoreData] = useState(true);
  const [isDiscussionLoading, setDiscussionLoading] = useState(false);
  const isMounted = useRef(false);
  const {
    discussions,
    actionType,
    emptyDiscussion: isFeedRefreshed,
    discussionLoading,
  } = useSelector(store => store.discussionReducer);
  const { RGFeed } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();
  const isMobileViewport = useIsMobile();

  // this is called everytime we scroll and on component mount.
  function loadData() {
    dispatch(discussionFetchLogic(filterPage, fetchDiscussions));
  }

  function handleScrolling() {
    if (dispatch(handleFeedScrolling())) {
      loadData();
    }
  }

  function noDiscussionFound() {
    setHasMoreData(false);
  }

  // triggered when specialty changes, we empty the discussions in store
  function refreshFeed() {
    setHasMoreData(true);
    // re-trigger initial data load for the new specialty
    if (loadFeedOnMount) {
      loadData();
    }
  }

  useEffect(() => {
    Mixpanel.track('NewsFeedScreen', {
      action: 'shown',
      screen: 'newsfeed',
    });
    return () => {
      dispatch(resetDiscussionActionType());
      setHasMoreData(true);
    };
  }, []);

  useEffect(() => {
    if (isFeedRefreshed) {
      refreshFeed();
    } else if (isMounted.current === false && loadFeedOnMount) {
      loadData();
    }
    if (diseaseParam && isMounted.current && !loadFeedOnMount) {
      refreshFeed();
    }
    isMounted.current = true;
  }, [isFeedRefreshed, diseaseParam]);
  useEffect(() => {
    setDiscussionLoading(discussionLoading);
  }, [discussionLoading]);

  useEffect(() => {
    // If total discussions count is 1 then loader not required.
    if (discussions.length === 1) {
      noDiscussionFound();
    }
  }, [discussions.length]);

  useEffect(() => {
    if (actionType === 'PAGE_BASED_API_CALL') {
      loadData();
    }
    if (actionType === 'DISCUSSIONS_NOT_FOUND_WITH_FILTERS') {
      noDiscussionFound();
    }
    if (actionType === 'RESET_ACTION_TYPE') {
      setHasMoreData(true);
    }
    if (actionType === 'DISCUSSION_STORE_UPDATE') {
      setDiscussionLoading(false);
    }
  }, [actionType]);

  function renderDiscussionsView() {
    // Get Discussion card JSX
    const discussionCard = discussionsView(
      discussions,
      source,
      dispatch,
      RGFeed,
      isMobileViewport,
      diseaseTitle,
      discussionFeedType
    );
    if (asFeed) {
      return (
        <div className="populate-discussion-component">
          <InfiniteScroller
            hasMoreData={hasMoreData}
            loadMore={handleScrolling}
            contentLoading={isDiscussionLoading}
            loader={<PopulateDiscussionLoader key={0} />}
          >
            {showAdditionalFilters && <AdditionalFiltersView />}
            {discussionCard}
          </InfiniteScroller>
          {!hasMoreData && <NotFoundBanner title={noMoreDiscussionsText} />}
        </div>
      );
    }
    if (discussions.length === 0) {
      return <LoaderPlaceholder />;
    }
    return <div>{discussionCard}</div>;
  }

  return (
    <Fragment>
      {renderDiscussionsView()}
      {discussionFeedType !== DISCUSSION_FEED_TYPE.DRUG_UPDATES && (
        <StartDiscussionFab />
      )}
    </Fragment>
  );
};

export default PopulateDiscussion;
