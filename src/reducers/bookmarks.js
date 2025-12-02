const initialState = {
  discussions: [],
  news: [],
  actionType: '',
};

export default function bookmarksReducer(state = initialState, action) {
  switch (action.type) {
    case 'BOOKMARKS/DISCUSSIONS':
    case 'BOOKMARKS/NEWS':
      return {
        ...state,
        ...action.payload,
        actionType: action.type,
      };
    case 'BOOKMARKS/NO_DISCUSSIONS':
    case 'BOOKMARKS/NO_NEWS':
      return {
        ...state,
        actionType: action.type,
      };
    case 'SET_BOOKMARKED_ACTION':
      return {
        ...state,
        actionType: '',
      };
    default:
      return state;
  }
}
