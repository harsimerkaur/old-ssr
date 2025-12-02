import { push, replace } from 'connected-react-router';
import api from './api';
import consts from '../constants/ApiConstants';
import { setSessionId } from './authentication';
import { Mixpanel } from '../mixpanel';

export function setQuizAsSelectedByName(name) {
  return (dispatch, getState) => {
    const { quizCategories } = getState().quizReducer;
    dispatch({
      type: 'SET_QUIZ_CHALLENGES_CATEGORIES',
      payload: {
        quizCategories: quizCategories.map(cat => {
          return {
            ...cat,
            is_selected: cat.name === name,
          };
        }),
      },
    });
  };
}

function setQuizAsSelectedById(id) {
  return (dispatch, getState) => {
    const { quizCategories } = getState().quizReducer;
    dispatch({
      type: 'SET_QUIZ_CHALLENGES_CATEGORIES',
      payload: {
        challenges: [],
        quizStatus: 'loading',
        quizCategories: quizCategories.map(cat => {
          return {
            ...cat,
            is_selected: cat.id === id,
          };
        }),
      },
    });
  };
}

export function getQuizChallenges(selectedCategoryId = 'recent') {
  return async (dispatch, getState) => {
    dispatch({
      type: 'QUIZ_CHALLENGES',
      payload: {
        quizStatus: 'loading',
      },
    });

    const requestData = { category: selectedCategoryId };
    dispatch(setQuizAsSelectedById(selectedCategoryId));
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.QuizChallenges,
      getState,
      requestData
    );
    if (json.status === 0) {
      dispatch({
        type: 'QUIZ_SERVER_ERROR',
        payload: {
          quizStatus: 'empty',
        },
      });
      return;
    }
    const topPerformerView = json.data.filter(x => x.view_type === 2);
    const { categories = [] } =
      json.data.find(x => x.view_type === 'categories') || {};
    dispatch({
      type: 'QUIZ_CHALLENGES',
      payload: {
        challenges: json.data,
        quizStatus: 'loaded',
        questionIndex: 0,
        topPerformerQuiz:
          topPerformerView.length > 0 ? topPerformerView[0].quiz_id : null,
        quizCategories: categories,
        isOpenedFromWeb: json.data[0].opened_from_web,
        quizListMeta: json.data.find(x => x.view_type === 'meta') || {},
      },
    });
  };
}

export function getQuizDetails(params) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.QuizDetails,
      getState,
      params
    );
    const { quizData } = getState().quizReducer;
    if (json.message === 'login_to_continue') {
      dispatch({
        type: 'QUIZ_DETAILS_PENDING',
        payload: {
          quizData: {
            ...quizData,
            [params.quiz_id]: {
              ...quizData[params.quiz_id],
              quizPending: true,
            },
          },
        },
      });
      dispatch(replace('/quizResult'));
      return;
    }
    if (json.status === 0) {
      dispatch(push('/*'));
      return;
    }
    const sessionInResponse = Object.prototype.hasOwnProperty.call(
      json.data,
      'session_id'
    );
    if (json.data.response_type === 'quiz_page') {
      let extraPayload = {};
      if (sessionInResponse) {
        extraPayload = { sessionID: json.data.session_id };
      }
      const newQuizData = {
        ...quizData,
        [params.quiz_id]: {
          ...quizData[params.quiz_id],
          quizPopup: json.data.popup_details,
          quizQuestions: json.data.quiz_question_details,
        },
      };
      dispatch({
        type: 'QUIZ_PAGE_DETAILS',
        payload: {
          quizData: newQuizData,
          ...extraPayload,
        },
      });
      const { SessionId } = getState().authenticationReducer;
      if (SessionId === null && sessionInResponse) {
        dispatch(setSessionId(json.data.session_id));
      }
    } else if (json.data.response_type === 'result_page') {
      dispatch({
        type: 'QUIZ_PAGE_RESULT',
        payload: {
          quizData: {
            ...quizData,
            [params.quiz_id]: {
              ...quizData[params.quiz_id],
              quizPending: false,
              quizResult: json.data,
            },
          },
        },
      });
      dispatch(replace('/quizResult'));
    }
  };
}

export function submitAnswer(questionId, timeTaken, optionId, questionsLength) {
  return async (dispatch, getState) => {
    const { sessionID, quizId, questionIndex } = getState().quizReducer;
    const params = {
      session_key: sessionID,
      quiz_id: quizId,
      question_id: questionId,
      time_taken: timeTaken,
      option_id: optionId,
      question_index: questionIndex + 1,
      quiz_length: questionsLength,
    };
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.QuizAnswerSubmit,
      getState,
      params
    );
    if (json.status === 0) {
      dispatch(push('/*'));
      return;
    }
    if (params.quiz_length === params.question_index) {
      dispatch(getQuizDetails({ quiz_id: params.quiz_id }));
      return;
    }
    dispatch({
      type: 'QUIZ_QUESTION',
    });
  };
}

export function shareQuizOnFacebook() {
  return async (dispatch, getState) => {
    api('post', consts.HostUrl + consts.QuizSharedFacebook, getState, {
      quiz_id: getState().quizReducer.quizId,
    });
    const { quizData, quizId } = getState().quizReducer;
    const newQuizData = {
      ...quizData,
      [quizId]: {
        ...quizData[quizId],
        quizResult: {
          ...quizData[quizId].quizResult,
          shared_on_facebook: true,
        },
      },
    };
    dispatch({
      type: 'UPDATE_QUIZ',
      payload: {
        quizData: newQuizData,
      },
    });
  };
}

export function getQuizLeaderboard(page = 0, quizId) {
  return async (dispatch, getState) => {
    dispatch({
      type: 'QUIZ_LEADERBOARD_LOADING',
    });
    const params = { quiz_id: quizId, page };
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.QuizLeaderboard,
      getState,
      params
    );
    if (json.status === 0) {
      dispatch(push('/quiz'));
      return;
    }
    const { data: leaderboardData } = json;
    if (leaderboardData.users_data.length === 0) {
      dispatch({
        type: 'LEADERBOARD_NO_MORE_DATA',
      });
      return;
    }
    const { leaderboardData: challengeData } = getState().quizReducer;
    let newUserData = [];
    if (page === 0) {
      newUserData = leaderboardData.users_data;
    } else {
      newUserData =
        leaderboardData.users_data.length > 0
          ? [...challengeData.users_data, ...leaderboardData.users_data]
          : challengeData.users_data;
    }
    const newLeaderboardData = {
      self_user_data: leaderboardData.self_user_data,
      users_data: newUserData,
    };
    dispatch({
      type: 'QUIZ_LEADERBOARD_LOADED',
      payload: {
        leaderboardData: newLeaderboardData,
      },
    });
  };
}

export function submitCMECode(code, quizId) {
  return async (dispatch, getState) => {
    dispatch({
      type: 'SUBMITTING_QUIZ_CODE',
      payload: {
        cmeCodeMsg: '',
      },
    });
    const params = {
      code,
      quiz_id: quizId,
    };
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.SubmitCmeCode,
      getState,
      params
    );
    if (json.status === 1) {
      Mixpanel.track('WebQuiz', {
        action: 'main_page_topic_select',
        selection_id: quizId,
      });
      dispatch(push(`/quiz/${quizId}`));
    }
    dispatch({
      type: 'SUBMIT_QUIZ_CODE',
      payload: {
        cmeCodeMsg: json.status === 1 ? '' : json.message,
      },
    });
  };
}

export function setQuizInStore(quizId) {
  return {
    type: 'SET_QUIZ_ID',
    payload: {
      quizId,
    },
  };
}
