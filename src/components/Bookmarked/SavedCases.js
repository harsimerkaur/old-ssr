import React, { Fragment, useEffect, useReducer } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Loadable from 'react-loadable';
import { Helmet } from 'react-helmet';
import DiscussionCard from '../DiscussionCard';
import PopulateDiscussionLoader from '../PopulateDiscussionLoader';
import Empty from '../icons/Empty';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import {
  getBookmarkedDiscussions,
  emptyBookmarkedAction,
} from '../../actions/bookmarks';
import { isInViewport } from '../../helpers/helperFunctions';

const TITLE = `Your Bookmarked Cases | Curofy`;

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ '../Feedback'),
  loading: () => null,
  modules: ['../Feedback'],
  webpack: () => [require.resolveWeak('../Feedback')],
});

const initialState = {
  showLoader: true,
  hasNoBookMarks: false,
  page: 0,
  canFetch: true,
};

function reducer(state, action) {
  switch (action.type) {
    case 'BOOKMARKS/DISCUSSIONS':
      return {
        ...state,
        showLoader: false,
        hasNoBookMarks: false,
        page: state.page + 1,
        canFetch: true,
      };
    case 'BOOKMARKS/NO_DISCUSSIONS':
      return {
        ...state,
        showLoader: false,
      };
    case 'SET_LOADER':
      return {
        ...state,
        showLoader: true,
      };
    case 'TOGGLE_API_CALL':
      return {
        ...state,
        canFetch: action.payload,
      };
    default:
      return state;
  }
}

function useDiscussionsFetched(redDispatch) {
  const { actionType } = useSelector(store => store.bookmarksReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    if (actionType === 'BOOKMARKS/DISCUSSIONS') {
      redDispatch({
        type: 'BOOKMARKS/DISCUSSIONS',
      });
      dispatch(emptyBookmarkedAction());
    }
    if (actionType === 'BOOKMARKS/NO_DISCUSSIONS') {
      redDispatch({
        type: 'BOOKMARKS/NO_DISCUSSIONS',
      });
      dispatch(emptyBookmarkedAction());
    }
  }, [actionType]);
}

function useScrollFetch(getDiscussions, canFetch) {
  function handleFetch() {
    const allDiscussionsDisplayed = document.getElementsByClassName(
      'discussion-card-container'
    );
    if (allDiscussionsDisplayed.length > 0) {
      const lastDiscussionDisplayed =
        allDiscussionsDisplayed[allDiscussionsDisplayed.length - 1];
      if (isInViewport(lastDiscussionDisplayed)) {
        getDiscussions();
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

const SavedCases = () => {
  const [state, redDispatch] = useReducer(reducer, initialState);
  const isMobileViewport = useIsMobile();
  const dispatch = useDispatch();
  const { OtpVerfied } = useSelector(store => store.authenticationReducer);
  const { discussions } = useSelector(store => store.bookmarksReducer);
  const hasNoBookMarks = !(discussions.length > 0);

  function getDiscussions() {
    if (state.canFetch) {
      redDispatch({ type: 'TOGGLE_API_CALL', payload: false });
      redDispatch({ type: 'SET_LOADER' });
      dispatch(getBookmarkedDiscussions(state.page));
    }
  }

  useDiscussionsFetched(redDispatch);
  useScrollFetch(getDiscussions, state.canFetch);

  useEffect(() => {
    getDiscussions();
  }, []);

  return (
    <Fragment>
      <Helmet>
        <meta charSet="UTF-8" />
        <title>{TITLE}</title>
        <meta property="og:title" content={TITLE} />
      </Helmet>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        {state.showLoader === false && hasNoBookMarks && (
          <Empty title="No Cases" subtitle="You haven't saved any cases yet." />
        )}
        {discussions.map(discussionId => (
          <DiscussionCard key={discussionId} discussionId={discussionId} />
        ))}
        {state.showLoader && <PopulateDiscussionLoader />}
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {OtpVerfied && !isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default SavedCases;
