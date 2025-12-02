import React, { Fragment, useEffect, useReducer } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import Loadable from 'react-loadable';
import { Helmet } from 'react-helmet';
import PopulateDiscussionLoader from '../PopulateDiscussionLoader';
import Empty from '../icons/Empty';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import {
  getBookmarkedNews,
  emptyBookmarkedAction,
} from '../../actions/bookmarks';
import { isInViewport, getSEOUrl } from '../../helpers/helperFunctions';
import '../../componentcss/newslist.css';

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
    case 'BOOKMARKS/NEWS':
      return {
        ...state,
        showLoader: false,
        hasNoBookMarks: false,
        page: state.page + 1,
        canFetch: true,
      };
    case 'BOOKMARKS/NO_NEWS':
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

function useNewsFetched(redDispatch) {
  const { actionType } = useSelector(store => store.bookmarksReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    if (actionType === 'BOOKMARKS/NEWS') {
      redDispatch({
        type: 'BOOKMARKS/NEWS',
      });
      dispatch(emptyBookmarkedAction());
    }
    if (actionType === 'BOOKMARKS/NO_NEWS') {
      redDispatch({
        type: 'BOOKMARKS/NO_NEWS',
      });
      dispatch(emptyBookmarkedAction());
    }
  }, [actionType]);
}

function useScrollFetch(getNews, canFetch) {
  function handleFetch() {
    const allNewsDisplayed = document.getElementsByClassName('newscard_size');
    if (allNewsDisplayed.length > 0) {
      const lastNewsDisplayed = allNewsDisplayed[allNewsDisplayed.length - 1];
      if (isInViewport(lastNewsDisplayed)) {
        getNews();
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

const createNewsCard = ({ id, title, author, feature_image: featureImage }) => (
  <Link
    key={id}
    to={`/news/${id.toString()}-${getSEOUrl(title)}`}
    className="newscard_size"
    style={{ marginBottom: '8px' }}
  >
    <div>
      <p className="news_title">{title}</p>
      <div className="display_flex">
        <i className="fa fa-rss" aria-hidden="true" />
        <p className="author-details">{author}</p>
      </div>
    </div>
    <div>
      <img className="newslist_size" src={featureImage} alt={title} />
    </div>
  </Link>
);

const SavedNews = () => {
  const [state, redDispatch] = useReducer(reducer, initialState);
  const isMobileViewport = useIsMobile();
  const dispatch = useDispatch();
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const { news } = useSelector(store => store.bookmarksReducer);
  const hasNoBookMarks = !(news.length > 0);

  function getNews() {
    if (state.canFetch) {
      redDispatch({ type: 'TOGGLE_API_CALL', payload: false });
      redDispatch({ type: 'SET_LOADER' });
      dispatch(getBookmarkedNews(state.page));
    }
  }

  useNewsFetched(redDispatch);
  useScrollFetch(getNews, state.canFetch);

  useEffect(() => {
    getNews();
  }, []);

  return (
    <Fragment>
      <Helmet>
        <meta charSet="UTF-8" />
        <title>Your Bookmarked News | Curofy</title>
        <meta property="og:title" content="Your Bookmarked News | Curofy" />
      </Helmet>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        {state.showLoader === false && hasNoBookMarks && (
          <Empty
            title="You haven't saved any news yet!"
            subtitle="Start saving your favourite news. You will build a great knowledge repository for yourself."
          />
        )}
        {news.map(createNewsCard)}
        {state.showLoader && <PopulateDiscussionLoader />}
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {OtpVerified && !isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default SavedNews;
