const CONNECTION_STATE = {
  hasNoData: false,
  isLoading: false,
  page: 0,
  connections: [],
  recommendations: [],
};

const LOAN_FORM_FIELDS = {
  fields: [],
  sub_text: '',
  top_image: '',
};

export const GENERIC_FORM = {
  dataLoading: true,
  dataNotFound: false,
  loanForm: LOAN_FORM_FIELDS,
  formName: '',
  submitStatus: 'INITIAL',
};

const initialState = {
  countData: {
    doctorCount: '480,000',
    cityCount: '1,500',
    subSpecialtyCount: '1,000',
    discussionCount: '420,000',
  },
  showAddtoHome: false,
  curofyFriends: {
    user_values: [],
    count: 0,
  },
  showStartDiscussion: false,
  userFollowerList: CONNECTION_STATE,
  userFollowingList: CONNECTION_STATE,
  loanForm: LOAN_FORM_FIELDS,
  collegeFriends: {},
  profileViews: {},
  genericForm: GENERIC_FORM,
  actionType: '',
  elsevierArticleHash: {},
  elsevierArticleErrorMsg: '',
};

export default function extrasReducer(state = initialState, action) {
  switch (action.type) {
    case 'RECEIVE/CUROFY_COUNT':
    case 'ADD_TO_HOME_TRIGGER':
    case 'EXTRAS_ACTION/CHANGE':
    case 'CURFOY_FRIENDS/GET':
    case 'START_DISCUSSION/TOGGLE':
    case 'LOAN_FORM_FIELDS':
    case 'COLLEGE_FRIEND_FETCHING':
    case 'COLLEGE_FRIEND_ISSUE':
    case 'COLLEGE_FRIEND_FOUND':
    case 'COLLEGE_FRIENDS_LIST_CONNECT':
    case 'PROFILE_VIEWS/FETCH':
    case 'PROFILE_VIEWS_LIST_CONNECT':
    case 'GENERIC_FORM/FETCHING':
    case 'GENERIC_FORM/FETCHED':
    case 'GENERIC_FORM/NOT_FOUND':
    case 'GENERIC_FORM/SUBMITTING':
    case 'GENERIC_FORM/SUBMIT_ERROR':
    case 'GENERIC_FORM/SUBMITTED':
    case 'ADD_TO_HOME_CLOSED':
      return {
        ...state,
        ...action.payload,
      };
    case 'ELSEVIER_ARTICLE/FETCHED':
    case 'ELSEVIER_ARTICLE/ERROR':
      return {
        ...state,
        actionType: action.type,
        ...action.payload,
      };
    case 'FEEDBACK/RECEIVED':
    case 'ERROR/CUROFY_COUNT':
      return {
        ...state,
        actionType: action.type,
      };
    case 'CLEAR_EXTRAS_DATA':
      return {
        ...initialState,
        countData: state.countData,
      };
    case 'USER_FOLLOWER_FETCHING':
      return {
        ...state,
        userFollowerList: {
          ...state.userFollowerList,
          isLoading: true,
          page: action.isInitial ? 0 : state.userFollowerList.page,
          connections: action.isInitial
            ? []
            : state.userFollowerList.connections,
          recommendations: [],
        },
      };
    case 'USER_FOLLOWER_LIST_ISSUE':
      return {
        ...state,
        userFollowerList: {
          ...state.userFollowerList,
          hasNoData: true,
          isLoading: false,
        },
      };
    case 'FETCHED_USER_FOLLOWER_LIST':
      return {
        ...state,
        userFollowerList: {
          ...state.userFollowerList,
          isLoading: false,
          page: state.userFollowerList.page + 1,
          connections: [
            ...state.userFollowerList.connections,
            ...action.payload,
          ],
        },
      };
    case 'FETCHED_USER_RECOMMENDATION_LIST':
      return {
        ...state,
        userFollowerList: {
          ...state.userFollowerList,
          isLoading: false,
          hasNoData: true,
          recommendations: action.payload,
        },
      };
    case 'USER_FOLLOWER_LIST_CONNECT':
      return {
        ...state,
        userFollowerList: {
          ...state.userFollowerList,
          connections: action.payload,
        },
      };
    case 'USER_FOLLOWER_RECOMMENDATIONS_CONNECT':
      return {
        ...state,
        userFollowerList: {
          ...state.userFollowerList,
          recommendations: action.payload,
        },
      };
    case 'USER_FOLLOWING_FETCHING':
      return {
        ...state,
        userFollowingList: {
          ...state.userFollowingList,
          isLoading: true,
          page: action.isInitial ? 0 : state.userFollowingList.page,
          connections: action.isInitial
            ? []
            : state.userFollowingList.connections,
        },
      };
    case 'USER_FOLLOWING_LIST_ISSUE':
      return {
        ...state,
        userFollowingList: {
          ...state.userFollowingList,
          hasNoData: true,
          isLoading: false,
        },
      };
    case 'FETCHED_USER_FOLLOWING_LIST':
      return {
        ...state,
        userFollowingList: {
          ...state.userFollowingList,
          isLoading: false,
          page: state.userFollowingList.page + 1,
          connections: [
            ...state.userFollowingList.connections,
            ...action.payload,
          ],
        },
      };
    case 'USER_FOLLOWING_LIST_CONNECT':
      return {
        ...state,
        userFollowingList: {
          ...state.userFollowingList,
          connections: action.payload,
        },
      };
    default:
      return state;
  }
}
