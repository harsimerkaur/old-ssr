const initialState = {
  isLoading: true,
  geniesList: [],
  isLoadingError: false,
  errorMessage: '',
  genieSubSections: [],
};

export default function genieReducer(state = initialState, action) {
  switch (action.type) {
    case 'REQUEST/GENIE_LIST':
    case 'REQUEST/GENIE_SUB_TABS':
      return {
        ...state,
        isLoadingError: false,
        isLoading: true,
        errorMessage: '',
      };
    case 'RECEIVE/GENIE_LIST':
      return {
        ...state,
        isLoading: false,
        geniesList: action.payload,
        isLoadingError: false,
        errorMessage: '',
      };
    case 'RECEIVE/GENIE_SUB_TABS':
      return {
        ...state,
        isLoading: false,
        genieSubSections: action.payload,
        isLoadingError: false,
        errorMessage: '',
      };
    case 'ERROR/GENIE_LIST':
    case 'ERROR/GENIE_SUB_TABS':
      return {
        ...initialState,
        errorMessage: action.payload,
        isLoadingError: true,
      };
    default:
      return state;
  }
}
