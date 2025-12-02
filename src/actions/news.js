import api from './api';
import consts from '../constants/ApiConstants';
import { parseQueryParameter } from '../helpers/helperFunctions';

export function emptyAction() {
  return {
    type: 'SET_NEWS_ACTION',
  };
}

function getFirstNewsFromSearch(searchString = '') {
  const searchParams = parseQueryParameter(searchString);
  return Object.prototype.hasOwnProperty.call(searchParams, 'firstNews')
    ? searchParams.firstNews
    : '';
}

export function getShortNewsCarousel(currentIndex, lastShortNewsId) {
  return async (dispatch, getState) => {
    if (currentIndex === -1) {
      dispatch({
        type: 'EMPTY_NEWS_LIST',
      });
    }
    const params = {
      current_page: currentIndex + 1,
      last_news: lastShortNewsId,
      first_news: getFirstNewsFromSearch(getState().router.location.search),
    };
    const apiURL = consts.HostUrl + consts.ShortNewsCarousel;
    const { data: json } = await api('get', apiURL, getState, params);
    if (json.status === 0) {
      return;
    }
    dispatch({
      type: 'FETCHED_NEWS_LIST',
      payload: json.data,
    });
  };
}

export function getNewsDetails(newsId, source = 'client') {
  return async (dispatch, getState) => {
    const params = {
      id: newsId,
      send_suggestions_news_and_cases: false,
    };
    const { newsDetails } = getState().newsReducer;
    const fetchingDetails = {
      ...newsDetails,
      [newsId]: {
        status: `${source}_loading`,
        data: {},
      },
    };
    dispatch({
      type: 'FETCHING_NEWS_DETAILS',
      payload: {
        newsDetails: fetchingDetails,
      },
    });
    const apiURL = consts.HostUrl + consts.GetNews;
    const { data: json } = await api('get', apiURL, getState, params);
    if (json.status === 0) {
      const fetchedDetails = {
        ...newsDetails,
        [newsId]: {
          status: `${source}_loaded`,
          data: {},
        },
      };
      dispatch({
        type: 'FETCHED_NEWS_DETAILS',
        payload: {
          newsDetails: fetchedDetails,
        },
      });
    }
    const fetchedDetails = {
      ...newsDetails,
      [newsId]: {
        status: `${source}_loaded`,
        data: json.data,
      },
    };
    dispatch({
      type: 'FETCHED_NEWS_DETAILS',
      payload: {
        newsDetails: fetchedDetails,
      },
    });
  };
}

export function getNewsData() {}
