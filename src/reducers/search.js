const searchResults = {
  Doctors: { content: [] },
  Cases: { content: [] },
  News: { content: [] },
};

const initialState = {
  searchResults,
  specialty: '',
  city: '',
  specialtyResults: [],
  cityResults: [],
  recentSearches: {},
};

export default function searchReducer(state = initialState, action) {
  switch (action.type) {
    case 'SEARCH_NO_RESULT':
    case 'RECENT_SEARCH_SUCCESS':
    case 'TERM_SEARCH_SUCCESS':
    case 'SET_SEARCH_TAG':
    case 'TAG_SEARCH_FAILED':
    case 'TAG_SEARCH_RESULTS':
      return {
        ...state,
        ...action.payload,
        actionType: action.type,
      };
    case 'INITIAL_SEARCH_RESULTS':
      return {
        ...state,
        searchResults,
        actionType: action.type,
      };
    case 'INITIAL_RECENT_SEARCHES':
      return {
        ...state,
        recentSearches: {},
        actionType: action.type,
      };
    default:
      return state;
  }
}
