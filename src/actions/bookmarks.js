import api from './api';
import consts from '../constants/ApiConstants';
import { setDiscussionUserHash } from './discussion';

export function getBookmarkedDiscussions(page) {
  return async (dispatch, getState) => {
    const { discussions } = getState().bookmarksReducer;
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetUserSavedCases,
      getState,
      { page }
    );
    const bookmarks = json.data;
    if (bookmarks.length === 0) {
      dispatch({
        type: 'BOOKMARKS/NO_DISCUSSIONS',
      });
      return;
    }
    const apiDiscussions = bookmarks.map(x => x.discussions).flat();
    dispatch(setDiscussionUserHash(apiDiscussions));
    const discussionIds = apiDiscussions.map(x => x.discussion_id);
    const newDiscussions =
      page === 0 ? discussionIds : [...discussions, ...discussionIds];
    dispatch({
      type: 'BOOKMARKS/DISCUSSIONS',
      payload: {
        discussions: newDiscussions,
      },
    });
  };
}

export function getBookmarkedNews(page) {
  return async (dispatch, getState) => {
    const { news } = getState().bookmarksReducer;
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetUserSavedNews,
      getState,
      { page }
    );
    const bookmarks = json.data;
    if (bookmarks.length === 0) {
      dispatch({
        type: 'BOOKMARKS/NO_NEWS',
      });
      return;
    }
    const newNews = page === 0 ? bookmarks : [...news, ...bookmarks];
    dispatch({
      type: 'BOOKMARKS/NEWS',
      payload: {
        news: newNews,
      },
    });
  };
}

export function emptyBookmarkedAction() {
  return {
    type: 'SET_BOOKMARKED_ACTION',
  };
}
