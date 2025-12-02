const POST_DISCUSSION_DATA = {
  imageUrls: [],
  description: '',
  imgSrc: [],
};

const initialState = {
  discussionHash: {},
  suggestionHash: {},
  discussions: [],
  selectedFilter: '',
  userHash: {},
  userDetailsHash: {},
  userSuggestionHash: {},
  NewsList: {
    news: [],
  },
  emptyNewsList: false,
  jobsDetails: {},
  jobdetaillist: {},
  filters: [],
  flatFilters: [],
  extraFilters: [],
  goBackTabValue: '',
  discussionSpecialtyTag: '',
  findCollegeFriend: [],
  findFriendInstituteId: '',
  emptycollegeList: false,
  userTaskDetail: {},
  userFollowerList: [],
  emptyUserFollowerList: false,
  userFollowerRecommendationList: [],
  userFollowingList: [],
  emptyUserfollowingList: false,
  // if true, dont request API
  hinderUpdateDiscussionsCall: false,
  // requesting page for discussions to API
  currentPageForDiscussFeed: 0,
  // total number of discussions loaded from API
  totalPagesCalled: 0,
  category_id: '',
  newCasePosted: {},
  scrollPosition: -1,
  emptyDiscussion: false,
  postDiscussionData: POST_DISCUSSION_DATA,
  actionType: '',
  viewedSponsorAdsIds: [],
  clickedSponsorAdsIds: [],
  diseasePageHash: {},
  diseasePageUsersLoading: true, // For Doctors tab on disease page.
  diseasePageLoading: true,
  diseasePageExists: true,
  diseaseUsers: [],
  diseasePageTrendingCases: [],
  diseasePageTrendingDiseases: [],
  discussionLoading: true,
  drugPageDataLoading: true,
  drugTopCardData: {},
  feedOpenedFromWeb: true,
  expertInsightsLoading: true,
  ads: [],
};

export default function discussionReducer(state = initialState, action) {
  switch (action.type) {
    case 'FETCHED_DISCUSSION_DETAIL':
    case 'FETCHED_DISCUSSION_SUGGESTION':
    case 'FETCHED_USER_DETAIL':
    case 'FETCHED_USER_SUGGESTION':
    case 'DISCUSSIONS_NOT_FOUND_WITH_FILTERS':
    case 'SPONSOR_ADS_TRACKED':
    case 'SET_DISEASE_PAGE':
    case 'DISEASE_DOES_NOT_EXIST':
    case 'FETCHING_USER_DISEASE_PAGE':
    case 'FETCHED_USER_DISEASE_PAGE':
    case 'FETCHED_TRENDING_CASES':
    case 'FETCHED_TRENDING_DISEASES':
    case 'FETCHING_DRUG_PAGE_DATA':
    case 'FETCHED_DRUG_PAGE_DATA':
    case 'FETCHING_DISEASE_PAGE':
    case 'EXPERT_INSGHTS/FETCHING':
    case 'EXPERT_INSIGHTS/FETCHED':
    case 'CLEAR_DISCUSSIONS':
    case 'FETCHING_DISCUSSION_ADS':
    case 'FETCHED_DISCUSSION_ADS/SUCCESS':
    case 'FETCHED_DISCUSSION_ADS/ERROR':
      return {
        ...state,
        ...action.payload,
        actionType: action.type,
      };
    case 'DISCUSSION_NOT_FOUND':
    case 'USER_NOT_FOUND':
    case 'SET_DISCUSSION_ACTION':
    case 'PAGE_BASED_API_CALL':
    case 'DISCUSSION_LOADING':
    case 'DISEASE_USERS_DATA_EXISTS':
    case 'DISEASE_USERS_NO_MORE_DATA':
    case 'DISEASE_PAGE_NO_FEED':
    case 'RESET_ACTION_TYPE':
    case 'DISCUSSION_STORE_UPDATE':
      return {
        ...state,
        actionType: action.type,
      };
    case 'GET_DISCUSSIONS_WITH_FILTERS':
    case 'USER_TASK_DETAIL_DATA':
    case 'UPDATE_FEED':
    case 'HINDER_UPDATE_DISCUSSION':
    case 'EMPTY_DISCUSSIONS':
    case 'CURRENT_PAGE_FEED_UPDATE':
    case 'UPDATE_SELECTED_FILTER':
    case 'UPDATE_FILTERS':
    case 'REFRESH_FEED':
    case 'DISCUSSIONS/USERS/HASH':
    case 'CASE_POST/NEW':
    case 'UPDATE_DISCUSSION_GENERIC':
    case 'UPDATE_USER_GENERIC':
    case 'USER_DETAILS_LIST_CONNECT':
    case 'LIKED_SHORT_NEWS':
    case 'SET_SCROLL_POSITION':
    case 'SAVE_DISCUSSION_POSTING_DATA':
    case 'DELETE_DISCUSSION':
    case 'NEW_DISCUSSION_IMAGE_WAIT_STARTS':
    case 'NEW_DISCUSSION_IMAGE_WAIT_DONE':
    case 'SET_EXTRA_FILTER':
    case 'CLEAR_DISEASE_DOCTORS':
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
}
