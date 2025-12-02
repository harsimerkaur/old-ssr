const initialState = {
  leaderboardData: {
    self_user_data: {},
    users_data: [],
  },
  leaderboardLoading: true,
  quizData: {},
  questionIndex: 0,
  challengeData: {},
  topPerformerQuiz: null,
  quizId: null,
  challenges: [],
  cmeCodeMsg: '',
  sessionID: null,
  actionType: '',
  quizCategories: [{ id: 'recent', name: 'Recent', is_selected: true }],
  quizStatus: 'loading',
  isOpenedFromWeb: true,
  quizListMeta: {},
};

export default function quizReducer(state = initialState, action) {
  switch (action.type) {
    case 'QUIZ_CHALLENGES':
    case 'QUIZ_DETAILS_PENDING':
    case 'QUIZ_PAGE_DETAILS':
    case 'QUIZ_PAGE_RESULT':
    case 'QUIZ_CHALLENGES_FREIND':
    case 'SET_QUIZ_ID':
    case 'SUBMIT_QUIZ_CODE':
    case 'SUBMITTING_QUIZ_CODE':
    case 'UPDATE_QUIZ':
    case 'SET_QUIZ_CHALLENGES_CATEGORIES':
    case 'QUIZ_SERVER_ERROR':
      return {
        ...state,
        ...action.payload,
        actionType: action.type,
      };
    case 'QUIZ_QUESTION':
      return {
        ...state,
        questionIndex: state.questionIndex + 1,
        actionType: action.type,
      };
    case 'QUIZ_LEADERBOARD_LOADING':
      return {
        ...state,
        leaderboardLoading: true,
        actionType: action.type,
      };
    case 'QUIZ_LEADERBOARD_LOADED':
      return {
        ...state,
        ...action.payload,
        leaderboardLoading: false,
        actionType: action.type,
      };
    case 'LEADERBOARD_NO_MORE_DATA':
      return {
        ...state,
        actionType: action.type,
      };
    default:
      return state;
  }
}
