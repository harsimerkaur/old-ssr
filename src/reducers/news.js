const initialState = {
  shortNewsCarousel: [],
  actionType: '',
  newsDetails: {},
};

export default function newsReducer(state = initialState, action) {
  switch (action.type) {
    case 'FETCHED_NEWS_LIST':
      return {
        ...state,
        shortNewsCarousel: [...state.shortNewsCarousel, ...action.payload],
        actionType: action.type,
      };
    case 'FETCHING_NEWS_DETAILS':
    case 'FETCHED_NEWS_DETAILS':
      return {
        ...state,
        ...action.payload,
      };
    case 'EMPTY_NEWS_LIST':
      return {
        ...state,
        shortNewsCarousel: [],
      };
    case 'SET_NEWS_ACTION':
      return {
        ...state,
        actionType: '',
      };
    default:
      return state;
  }
}
