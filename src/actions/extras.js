import { push, go, replace } from 'connected-react-router';
import api from './api';
import consts from '../constants/ApiConstants';
import { Mixpanel } from '../mixpanel';
import { updateUserGeneric } from './discussion';
import { parseQueryParameter } from '../helpers/helperFunctions';
import { GENERIC_FORM } from '../reducers/extras';

export const COLLEGE_STATE = {
  hasNoData: false,
  isLoading: false,
  page: 0,
  users: [],
};

// unused
export function getSmsForApp(phone) {
  return (dispatch, getState) => {
    api('post', consts.HostUrl + consts.GetSMS, getState, { phone });
  };
}

// unused
function receiveCount(countData) {
  const {
    doctor_count: doctorCount,
    city_count: cityCount,
    sub_speciality_count: subSpecialtyCount,
    discussion_count: discussionCount,
  } = countData;
  return {
    type: 'RECEIVE/CUROFY_COUNT',
    payload: {
      countData: {
        doctorCount,
        cityCount,
        subSpecialtyCount,
        discussionCount,
      },
    },
  };
}

export function getCount() {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetCount,
      getState
    );
    if (json.status === 1) {
      dispatch(receiveCount(json.data));
    } else {
      dispatch({
        type: 'ERROR/CUROFY_COUNT',
      });
    }
  };
}

export function addtoHome() {
  Mixpanel.track('WebAddToHomeScreenCard', {
    action: 'shown',
  });
  return {
    type: 'ADD_TO_HOME_TRIGGER',
    payload: {
      showAddtoHome: true,
    },
  };
}

export function hideAddtoHome() {
  return {
    type: 'ADD_TO_HOME_CLOSED',
    payload: {
      showAddtoHome: false,
    },
  };
}

export function giveFeedback(data) {
  return (dispatch, getState) => {
    dispatch({
      type: 'FEEDBACK/RECEIVED',
    });
    api('post', consts.HostUrl + consts.GiveFeedback, getState, {
      ...data,
      username: getState().authenticationReducer.username,
    });
  };
}

export function getCurofyFriends() {
  return async (dispatch, getState) => {
    const { phno: mobileNumber } = getState().authenticationReducer;
    if (mobileNumber) {
      const params = {
        mobile_no: mobileNumber,
      };
      const { data: json } = await api(
        'get',
        consts.HostUrl + consts.GetCurofyFriends,
        getState,
        params
      );
      if (json.data) {
        dispatch({
          type: 'CURFOY_FRIENDS/GET',
          payload: {
            curofyFriends: json.data,
          },
        });
      }
    }
  };
}

export function toggleStartDiscussion(toState) {
  return {
    type: 'START_DISCUSSION/TOGGLE',
    payload: {
      showStartDiscussion: toState,
    },
  };
}

export function fetchProfileViews(source = 'direct') {
  return async (dispatch, getState) => {
    const { profileViews = {} } = getState().extrasReducer;
    const hasViews = Object.keys(profileViews).length > 0;
    if (source === 'direct' && hasViews) {
      return;
    }
    const params = {
      page: 0,
      days: 30,
    };
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.ProfileViews,
      getState,
      params
    );
    if (json.status === 1) {
      dispatch({
        type: 'PROFILE_VIEWS/FETCH',
        payload: {
          profileViews: json.data,
        },
      });
    }
  };
}

export function trackViewForItem(params) {
  return (dispatch, getState) => {
    api('post', consts.HostUrl + consts.CurofyItemRead, getState, params);
  };
}

export function notificationReadClick(notificationId) {
  return (dispatch, getState) => {
    const notificationURL = `/notification/${notificationId}`;
    const requestData = { value: JSON.stringify({ read: true }) };
    api('post', consts.HostUrl + notificationURL, getState, requestData);
  };
}

export function clearExtras() {
  return {
    type: 'CLEAR_EXTRAS_DATA',
  };
}

export function goBackHistory(customRoute = '/', shouldReplaceRoute = false) {
  return (dispatch, getState) => {
    const { location } = getState().router;
    if (shouldReplaceRoute) {
      dispatch(replace(customRoute));
    } else if (location.key === null) {
      dispatch(push(customRoute));
    } else {
      dispatch(go(-1));
    }
  };
}

function saveAndDispatchFollowerList(viewType = '', fetchedData = []) {
  return dispatch => {
    if (viewType === 'followers') {
      dispatch({
        type: 'FETCHED_USER_FOLLOWER_LIST',
        payload: fetchedData,
      });
    }
    if (viewType === 'recommendations') {
      dispatch({
        type: 'FETCHED_USER_RECOMMENDATION_LIST',
        payload: fetchedData,
      });
    }
    if (viewType === 'following') {
      dispatch({
        type: 'FETCHED_USER_FOLLOWING_LIST',
        payload: fetchedData,
      });
    }
  };
}

// User Follower List Fetching
export function getUserFollowerList(isInitial) {
  return async (dispatch, getState) => {
    dispatch({
      type: 'USER_FOLLOWER_FETCHING',
      isInitial,
    });
    const { userFollowerList } = getState().extrasReducer;
    const { UserName } = getState().authenticationReducer;
    const requestData = {
      page: userFollowerList.page,
      user: UserName,
    };
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetUserFollowers,
      getState,
      requestData
    );
    if (json.status === 0) {
      dispatch({
        type: 'USER_FOLLOWER_LIST_ISSUE',
      });
      return;
    }
    if (json.data.length === 0 && requestData.page === 0) {
      const { data: recommendations } = await api(
        'get',
        consts.HostUrl + consts.GetUserFollowersRecommendation,
        getState,
        requestData
      );
      const { status, data = [] } = recommendations;
      if (status === 1 && data.length > 0) {
        const recommendedUsers = data.map(user => ({
          ...user,
          is_following: false,
        }));
        dispatch(
          saveAndDispatchFollowerList('recommendations', recommendedUsers)
        );
        return;
      }
      dispatch({
        type: 'USER_FOLLOWER_LIST_ISSUE',
      });
      return;
    }
    if (json.data.length === 0) {
      dispatch({
        type: 'USER_FOLLOWER_LIST_ISSUE',
      });
      return;
    }
    dispatch(saveAndDispatchFollowerList('followers', json.data));
  };
}

// User Following List Fetching
export function getUserFollowingList(isInitial) {
  return async (dispatch, getState) => {
    dispatch({
      type: 'USER_FOLLOWING_FETCHING',
      isInitial,
    });
    const { userFollowingList } = getState().extrasReducer;
    const { UserName } = getState().authenticationReducer;
    const requestData = {
      page: userFollowingList.page,
      user: UserName,
    };
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetUserFollowing,
      getState,
      requestData
    );
    if (json.status === 0 || json.data.length === 0) {
      dispatch({
        type: 'USER_FOLLOWING_LIST_ISSUE',
      });
      return;
    }
    dispatch(saveAndDispatchFollowerList('following', json.data));
  };
}

// User Connections
function changeUserDiscussionHash(followedUsername, isFollowed) {
  return (dispatch, getState) => {
    const { userHash } = getState().discussionReducer;
    if (userHash && !Object.keys(userHash).includes(followedUsername)) {
      return;
    }
    const followedUserData = userHash[followedUsername];
    const newUserHash = {
      ...followedUserData,
      is_following: isFollowed,
    };
    dispatch(updateUserGeneric(followedUsername, newUserHash));
  };
}

export function followUserExtrasList(requestData, viewType, extras = {}) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.FollowUser,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    const { userFollowerList, userFollowingList } = getState().extrasReducer;
    if (viewType === 'followers') {
      const newUsersList = userFollowerList.connections.map(user => {
        const isFollowing =
          user.username === requestData.uname ? true : user.is_following;
        return {
          ...user,
          is_following: isFollowing,
        };
      });
      dispatch({
        type: 'USER_FOLLOWER_LIST_CONNECT',
        payload: newUsersList,
      });
      dispatch(changeUserDiscussionHash(requestData.uname, true));
    }
    if (viewType === 'recommendations') {
      const newUsersList = userFollowerList.recommendations.map(user => {
        const isFollowing =
          user.username === requestData.uname ? true : user.is_following;
        return {
          ...user,
          is_following: isFollowing,
        };
      });
      dispatch({
        type: 'USER_FOLLOWER_RECOMMENDATIONS_CONNECT',
        payload: newUsersList,
      });
      dispatch(changeUserDiscussionHash(requestData.uname, true));
    }
    if (viewType === 'following') {
      const newUsersList = userFollowingList.connections.map(user => {
        const isFollowing =
          user.username === requestData.uname ? true : user.is_following;
        return {
          ...user,
          is_following: isFollowing,
        };
      });
      dispatch({
        type: 'USER_FOLLOWING_LIST_CONNECT',
        payload: newUsersList,
      });
      dispatch(changeUserDiscussionHash(requestData.uname, true));
    }
    if (viewType === 'basicdetails') {
      const { userDetailsHash } = getState().discussionReducer;
      const newUserHash = {};
      Object.entries(userDetailsHash).forEach(eachUser => {
        const [alternateUsername, userData] = eachUser;
        newUserHash[alternateUsername] = userData;
        if (userData.user.username === requestData.uname) {
          newUserHash[alternateUsername] = {
            ...userData,
            is_following: true,
          };
        }
      });
      dispatch({
        type: 'USER_DETAILS_LIST_CONNECT',
        payload: {
          userDetailsHash: newUserHash,
        },
      });
      dispatch(changeUserDiscussionHash(requestData.uname, true));
    }
    if (viewType === 'collegefriends') {
      const { collegeFriends } = getState().extrasReducer;
      const newUsersList = collegeFriends[extras.instituteId].users.map(
        user => {
          const isFollowing =
            user.username === requestData.uname ? true : user.is_following;
          return {
            ...user,
            is_following: isFollowing,
          };
        }
      );
      dispatch({
        type: 'COLLEGE_FRIENDS_LIST_CONNECT',
        payload: {
          collegeFriends: {
            ...collegeFriends,
            [extras.instituteId]: {
              ...collegeFriends[extras.instituteId],
              users: newUsersList,
            },
          },
        },
      });
      dispatch(changeUserDiscussionHash(requestData.uname, true));
    }
    if (viewType === 'profileviews') {
      const { profileViews } = getState().extrasReducer;
      const newUsersList = profileViews.list.map(user => {
        const isFollowing =
          user.username === requestData.uname ? true : user.is_following;
        return {
          ...user,
          is_following: isFollowing,
        };
      });
      dispatch({
        type: 'PROFILE_VIEWS_LIST_CONNECT',
        payload: {
          profileViews: {
            ...profileViews,
            list: newUsersList,
          },
        },
      });
      dispatch(changeUserDiscussionHash(requestData.uname, true));
    }
  };
}

export function unfollowUserExtrasList(requestData, viewType, extras = {}) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.UnFollowUser,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    const { userFollowerList, userFollowingList } = getState().extrasReducer;
    if (viewType === 'followers') {
      const newUsersList = userFollowerList.connections.map(user => {
        const isFollowing =
          user.username === requestData.username2 ? false : user.is_following;
        return {
          ...user,
          is_following: isFollowing,
        };
      });
      dispatch({
        type: 'USER_FOLLOWER_LIST_CONNECT',
        payload: newUsersList,
      });
      dispatch(changeUserDiscussionHash(requestData.username2, false));
    }
    if (viewType === 'recommendations') {
      const newUsersList = userFollowerList.recommendations.map(user => {
        const isFollowing =
          user.username === requestData.username2 ? false : user.is_following;
        return {
          ...user,
          is_following: isFollowing,
        };
      });
      dispatch({
        type: 'USER_FOLLOWER_RECOMMENDATIONS_CONNECT',
        payload: newUsersList,
      });
      dispatch(changeUserDiscussionHash(requestData.username2, false));
    }
    if (viewType === 'following') {
      const newUsersList = userFollowingList.connections.map(user => {
        const isFollowing =
          user.username === requestData.username2 ? false : user.is_following;
        return {
          ...user,
          is_following: isFollowing,
        };
      });
      dispatch({
        type: 'USER_FOLLOWING_LIST_CONNECT',
        payload: newUsersList,
      });
      dispatch(changeUserDiscussionHash(requestData.username2, false));
    }
    if (viewType === 'basicdetails') {
      const { userDetailsHash } = getState().discussionReducer;
      const newUserHash = {};
      Object.entries(userDetailsHash).forEach(eachUser => {
        const [alternateUsername, userData] = eachUser;
        newUserHash[alternateUsername] = userData;
        if (userData.user.username === requestData.username2) {
          newUserHash[alternateUsername] = {
            ...userData,
            is_following: false,
          };
        }
      });
      dispatch({
        type: 'USER_DETAILS_LIST_CONNECT',
        payload: {
          userDetailsHash: newUserHash,
        },
      });
      dispatch(changeUserDiscussionHash(requestData.username2, false));
    }
    if (viewType === 'collegefriends') {
      const { collegeFriends } = getState().extrasReducer;
      const newUsersList = collegeFriends[extras.instituteId].users.map(
        user => {
          const isFollowing =
            user.username === requestData.username2 ? false : user.is_following;
          return {
            ...user,
            is_following: isFollowing,
          };
        }
      );
      dispatch({
        type: 'COLLEGE_FRIENDS_LIST_CONNECT',
        payload: {
          collegeFriends: {
            ...collegeFriends,
            [extras.instituteId]: {
              ...collegeFriends[extras.instituteId],
              users: newUsersList,
            },
          },
        },
      });
      dispatch(changeUserDiscussionHash(requestData.username2, false));
    }
    if (viewType === 'profileviews') {
      const { profileViews } = getState().extrasReducer;
      const newUsersList = profileViews.list.map(user => {
        const isFollowing =
          user.username === requestData.username2 ? false : user.is_following;
        return {
          ...user,
          is_following: isFollowing,
        };
      });
      dispatch({
        type: 'PROFILE_VIEWS_LIST_CONNECT',
        payload: {
          profileViews: {
            ...profileViews,
            list: newUsersList,
          },
        },
      });
      dispatch(changeUserDiscussionHash(requestData.username2, true));
    }
  };
}

export function getLoanForm(form, toggleModal) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetLoanForm,
      getState,
      { form }
    );
    if (json.status === 0) {
      toggleModal();
      return;
    }
    dispatch({
      type: 'LOAN_FORM_FIELDS',
      payload: {
        loanForm: json.data,
      },
    });
    Mixpanel.track('LoanPopupWeb', { action: 'shown' });
  };
}

function getRedirectFromSearch(searchString = '') {
  const searchParams = parseQueryParameter(searchString);
  return Object.prototype.hasOwnProperty.call(searchParams, 'redirect_token')
    ? searchParams.redirect_token
    : '';
}

export function submitLoanFormAction(formFields, toggleModal) {
  return async (dispatch, getState) => {
    const requestData = {
      ...formFields,
      redirect_token: getRedirectFromSearch(getState().router.location.search),
    };
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.SubmitLoanForm,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    toggleModal();
    if (typeof window !== 'undefined') {
      if (json.data.redirect_url) {
        window.location.href = json.data.redirect_url;
      }
    }
    Mixpanel.track('LoanPopupWeb', { action: 'submit' });
  };
}

export function submitLoanGenericFormAction(formFields) {
  return async (dispatch, getState) => {
    const requestData = {
      ...formFields,
      redirect_token: getRedirectFromSearch(getState().router.location.search),
    };
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.SubmitLoanForm,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }

    Mixpanel.track('LoanPopupWeb', { action: 'submit' });
  };
}

function loadingCollegeFriends(instituteId, isInitial) {
  return (dispatch, getState) => {
    const { collegeFriends } = getState().extrasReducer;
    let payload = {};
    if (isInitial) {
      payload = COLLEGE_STATE;
    } else {
      payload = {
        ...collegeFriends[instituteId],
        isLoading: true,
      };
    }
    dispatch({
      type: 'COLLEGE_FRIEND_FETCHING',
      payload: {
        collegeFriends: {
          ...collegeFriends,
          [instituteId]: payload,
        },
      },
    });
  };
}

function notFoundCollegeFriends(instituteId) {
  return (dispatch, getState) => {
    const { collegeFriends } = getState().extrasReducer;
    dispatch({
      type: 'COLLEGE_FRIEND_ISSUE',
      payload: {
        collegeFriends: {
          ...collegeFriends,
          [instituteId]: {
            ...collegeFriends[instituteId],
            hasNoData: true,
            isLoading: false,
          },
        },
      },
    });
  };
}

function foundCollegeFriends(instituteId, users) {
  return (dispatch, getState) => {
    const { collegeFriends } = getState().extrasReducer;
    dispatch({
      type: 'COLLEGE_FRIEND_FOUND',
      payload: {
        collegeFriends: {
          ...collegeFriends,
          [instituteId]: {
            ...collegeFriends[instituteId],
            page: collegeFriends[instituteId].page + 1,
            users: [...collegeFriends[instituteId].users, ...users],
            isLoading: false,
          },
        },
      },
    });
  };
}

export function getCollegeFriend(instituteId, isInitial) {
  return async (dispatch, getState) => {
    dispatch(loadingCollegeFriends(instituteId, isInitial));
    const requestData = {
      institute_id: instituteId,
      page: getState().extrasReducer.collegeFriends[instituteId].page,
    };
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.FindCollegeFriend,
      getState,
      requestData
    );
    if (json.status === 0) {
      dispatch(notFoundCollegeFriends(instituteId));
      return;
    }
    if (json.data.users.length === 0) {
      dispatch(notFoundCollegeFriends(instituteId));
      return;
    }
    dispatch(foundCollegeFriends(instituteId, json.data.users));
  };
}

export function noGenericFormFound(formName) {
  const genericForm = {
    dataNotFound: true,
    dataLoading: false,
    loanForm: GENERIC_FORM.loanForm,
    formName,
  };
  return {
    type: 'GENERIC_FORM/NOT_FOUND',
    payload: {
      genericForm,
    },
  };
}

export function fetchGenericFormData(form) {
  return async (dispatch, getState) => {
    dispatch({
      type: 'GENERIC_FORM/FETCHING',
      payload: {
        genericForm: {
          ...GENERIC_FORM,
          formName: form,
        },
      },
    });
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetLoanForm,
      getState,
      { form }
    );
    if (json.status === 0) {
      dispatch(noGenericFormFound(form));
      return;
    }
    if (json.data.fields.length === 0) {
      dispatch(noGenericFormFound(form));
      return;
    }
    dispatch({
      type: 'GENERIC_FORM/FETCHED',
      payload: {
        genericForm: {
          ...getState().extrasReducer.genericForm,
          dataLoading: false,
          loanForm: json.data,
          formName: form,
        },
      },
    });
    Mixpanel.track('WEBGenericForm', { action: 'shown' });
  };
}

export function submitGenericFormAction(formFields, formName) {
  return async (dispatch, getState) => {
    const requestData = {
      ...formFields,
      form: formName,
    };
    dispatch({
      type: 'GENERIC_FORM/SUBMITTING',
      payload: {
        genericForm: {
          ...getState().extrasReducer.genericForm,
          submitStatus: 'SUBMITTING',
        },
      },
    });
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.SubmitLoanForm,
      getState,
      requestData
    );
    if (json.status === 0) {
      dispatch({
        type: 'GENERIC_FORM/SUBMIT_ERROR',
        payload: {
          genericForm: {
            ...getState().extrasReducer.genericForm,
            submitStatus: 'ERROR',
          },
        },
      });
      return;
    }
    dispatch({
      type: 'GENERIC_FORM/SUBMITTED',
      payload: {
        genericForm: {
          ...getState().extrasReducer.genericForm,
          submitStatus: 'SUBMITTED',
        },
      },
    });
    if (typeof window !== 'undefined') {
      if (json.data.redirect_url) {
        window.location.href = json.data.redirect_url;
      }
    }
    Mixpanel.track('WEBGenericForm', { action: 'submit', form: formName });
  };
}

export function getSms(phone) {
  return async (dispatch, getState) => {
    await api('post', consts.HostUrl + consts.GetSMS, getState, { phone });
  };
}

export function readNotificationClick(notificationValue) {
  return async (dispatch, getState) => {
    const requestData = {
      value: JSON.stringify({ read: true }),
    };
    const notificationURL = `/notification/${notificationValue}`;
    await api('post', consts.HostUrl + notificationURL, getState, requestData);
  };
}

export function selectSponsoredDiscussion(discussionId) {
  return async (dispatch, getState) => {
    const requestData = {
      discussion_id: discussionId,
    };
    await api(
      'post',
      consts.HostUrl + consts.SponsoredClick,
      getState,
      requestData
    );
  };
}

export function getElsevierData({ article_id }) {
  return async (dispatch, getState) => {
    const requestData = {
      article_id: article_id,
    };
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetElsevierArticleData,
      getState,
      requestData
    );
    if (json.status) {
      const { elsevierArticleHash } = getState().extrasReducer;
      const newElsevierHash = {
        ...elsevierArticleHash,
        [article_id]: json.data,
      };
      dispatch({
        type: 'ELSEVIER_ARTICLE/FETCHED',
        payload: {
          elsevierArticleHash: newElsevierHash,
        },
      });
    } else {
      dispatch({
        type: 'ELSEVIER_ARTICLE/ERROR',
        payload: {
          elsevierArticleErrorMsg: json.message,
        },
      });
    }
  };
}
