import { push, go } from 'connected-react-router';
import Cookies from 'js-cookie';
import ReactGA from 'react-ga';
import api from './api';
import consts from '../constants/ApiConstants';
import { clearDiscussions } from './discussion';
import { doFirebaseWork, doPushTokenWork } from './notification';
import { clearExtras } from './extras';
import { Mixpanel } from '../mixpanel';
import { fireAuth } from '../firebase';
import { ROUTES_FOR_NAVIGATION } from '../utils/appConstants';
import {
  fetchedPhoneBookList,
  dispatchLoginTasks,
  showLoginTasks,
} from './logintasks';
import { applySaltEncryption } from '../helpers/helperFunctions';

const taskTypes = {
  showPhoneBookFriends: '/notification-task',
  showAddNotification: '/profilepic-task',
  showProfilePicture: '/home',
};

const taskNames = Object.keys(taskTypes);
const taskNextRoutes = Object.values(taskTypes);

export function setRedirectUrl(RedirectUrl) {
  return {
    type: 'REDIRECT_URL/SET',
    payload: {
      RedirectUrl,
    },
  };
}

export function categoryFilter() {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.CategoryFilter,
      getState
    );
    dispatch({
      type: 'TAG_LIST/SET',
      payload: {
        tagList: json.data,
      },
    });
  };
}

function otpGenerationFailed(message) {
  return {
    type: 'OTP/GENERATION_FAILED',
    payload: message,
  };
}

function invalidOtp(message) {
  return {
    type: 'OTP/INVALID',
    payload: message,
  };
}

/**
 * Returns true if sessionID and sessionId matches
 * and quizData has key quizId.
 *
 * @param {*} sessionId
 * @param {*} quizId
 * @param {*} quizData
 * @param {*} sessionID
 */
function checkPendingQuizForSessionId(sessionId, quizId, quizData, sessionID) {
  let pendingQuiz = false;
  let quiz = {};
  if (quizData[quizId]) {
    quiz = quizData[quizId];
    const { quizPending } = quiz;
    if (quizPending && sessionID === sessionId) {
      pendingQuiz = true;
    }
  }
  return pendingQuiz;
}

function waitForOtp({
  mobile_no: mobileNo,
  country_code: countryCode,
  session_id: sessionId,
  username,
  redirect_url: redirectUrl,
}) {
  return (dispatch, getState) => {
    let redirectUrlInstance = {};
    if (redirectUrl) {
      redirectUrlInstance = { RedirectUrl: redirectUrl };
    }
    dispatch({
      type: 'OTP/WAIT',
      payload: {
        MobileNo: mobileNo,
        phno: mobileNo,
        CountryCode: countryCode,
        SessionId: sessionId,
        UserName: username,
        flagLogin: 1,
        ...redirectUrlInstance,
      },
    });

    // Check if quizData exists in quiz store and quiz session Id matched with
    // session Id of user loging in. If matches then show otp form in quiz results flow.
    const { quizId, quizData, sessionID } = getState().quizReducer;
    const pendingQuizExists = checkPendingQuizForSessionId(
      sessionId,
      quizId,
      quizData,
      sessionID
    );
    if (pendingQuizExists) {
      dispatch({
        type: 'SHOW_QUIZ_OTP_FORM',
        payload: { pendingQuiz: quizId },
      });
    } else {
      dispatch(push('/login/otp'));
    }
  };
}

function newSignup({
  mobile_no: mobileNo,
  country_code: countryCode,
  session_id: sessionId,
  redirect_url: redirectUrl,
}) {
  return dispatch => {
    let redirectUrlInstance = {};
    if (redirectUrl) {
      redirectUrlInstance = { RedirectUrl: redirectUrl };
    }
    dispatch({
      type: 'OTP/NEW_SIGNUP',
      payload: {
        MobileNo: mobileNo,
        phno: mobileNo,
        CountryCode: countryCode,
        SessionId: sessionId,
        flagSignUp: 1,
        ...redirectUrlInstance,
      },
    });
    dispatch(push('/signup'));
  };
}

export function fetchPhoneBookList(defaultMobileNo = null) {
  return async (dispatch, getState) => {
    const { MobileNo } = getState().authenticationReducer;
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.FetchPhoneBookList,
      getState,
      { mobile_no: defaultMobileNo === null ? MobileNo : defaultMobileNo }
    );
    dispatch(
      fetchedPhoneBookList(json.status === 0 ? [] : json.data.users_list)
    );
  };
}

// login tasks action
export function changeLoginTasksStore(taskType) {
  return (dispatch, getState) => {
    dispatch(dispatchLoginTasks(taskNames, taskType));
    const whatToShow = taskNames.filter(
      popup => getState().loginTasksReducer[popup]
    );
    const loginTaskToShow = whatToShow.length > 0 ? whatToShow[0] : '';
    if (loginTaskToShow === '') {
      dispatch(showLoginTasks());
      const { RedirectUrl } = getState().authenticationReducer;
      if (RedirectUrl.length > 0) {
        dispatch(push(RedirectUrl));
        dispatch(setRedirectUrl(''));
      } else {
        dispatch(push(taskNextRoutes[taskType]));
      }
    } else {
      dispatch(push(taskNextRoutes[taskType]));
    }
  };
}

export function loginUser(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.GenerateOtp,
      getState,
      requestData
    );
    if (json.status === 0) {
      Mixpanel.track('WebNewSignUpLogin', {
        action: 'phone_number_error',
        mobile_no: requestData.mobile_no,
      });
      dispatch(otpGenerationFailed(json.message));
      return;
    }
    const responseData = {
      ...json.data,
      ...requestData,
    };

    // If user is registered.
    if (responseData.if_data_exists) {
      dispatch(fetchPhoneBookList(requestData.mobile_no));
      dispatch(waitForOtp(responseData));
      Mixpanel.track('WebNewSignUpLogin', {
        action: 'otp_generated_login',
      });
    } else {
      const { tagList = {} } = getState().authenticationReducer;
      if (Object.keys(tagList).length === 0) {
        await dispatch(categoryFilter());
      }
      dispatch(newSignup(responseData));
      Mixpanel.track('WebNewSignUpLogin', {
        action: 'otp_generated_register',
      });
    }
  };
}

const logoutSteps = () => (dispatch, getState) => {
  api('post', consts.HostUrl + consts.LogoutFromWeb, getState);
  fireAuth
    .signOut()
    .then(() => {
      // signed out of app success
    })
    .catch(() => {
      // An error happened.
    });
  dispatch(push('/login'));
  // empty already loaded discussions
  dispatch(clearDiscussions('', false));
  dispatch(clearExtras());

  if (typeof window !== 'undefined') {
    // logout of firebase
    window.localStorage.removeItem('FirebaseToken');
    window.localStorage.removeItem('FirebaseTokenExist');
    window.localStorage.removeItem('pushTokenSent');
  }

  Cookies.remove('FirebaseToken');
  Cookies.remove('FirebaseTokenExist');
  Cookies.remove('pushTokenSent');

  const cookieKeys = Object.keys(getState().authenticationReducer);
  cookieKeys.forEach(c => Cookies.remove(c));
  dispatch({
    type: 'USER/LOGOUT',
  });
};

function updateProfile(profile, extraPayloads = {}) {
  return {
    type: 'PROFILE/UPDATE',
    payload: {
      profile,
      UserName: profile.user.username,
      OtpVerified: true,
      ...extraPayloads,
    },
  };
}

export function redirectAfterLogin() {
  return (dispatch, getState) => {
    const { RedirectUrl } = getState().authenticationReducer;
    if (RedirectUrl.length > 0) {
      dispatch(push(RedirectUrl));
      dispatch(setRedirectUrl(''));
    } else {
      dispatch(push('/home'));
      dispatch({
        type: 'REDIRECT_URL/NONE',
      });
    }
  };
}

export function checkVerificationStatus(shouldRedirectToPhonebook = false) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.VerificationStatus,
      getState
    );
    const { status, data } = json;
    // logout user
    if (status === 'logout' || status === 0) {
      dispatch(logoutSteps());
      return 0;
    }
    dispatch({
      type: 'GRANTED_ACCESS',
      payload: {
        grantedAccess:
          data.verification_status === 'approved' && status ? 1 : 0,
      },
    });
    // Check if quizData exists in quiz store and quiz session Id matched with
    // session Id of user loging in.  If matches then redirect to quiz details page.
    const { quizId, quizData, sessionID } = getState().quizReducer;
    const { SessionId, pendingQuiz } = getState().authenticationReducer;
    const pendingQuizExists = checkPendingQuizForSessionId(
      SessionId,
      quizId,
      quizData,
      sessionID
    );
    if (shouldRedirectToPhonebook && !pendingQuizExists && !pendingQuiz) {
      dispatch(
        push({
          pathname: '/phonebook-friends',
          state: {
            fromLogin: true,
          },
        })
      );
    } else {
      dispatch(push(`/quiz/${quizId}`));
    }
    return 1;
  };
}

export function logoutUser() {
  return dispatch => {
    dispatch(logoutSteps());
  };
}

export function setSessionId(sessionId) {
  return {
    type: 'SESSION_ID/SET',
    payload: {
      SessionId: sessionId,
    },
  };
}

export function setUsername(username) {
  return {
    type: 'USERNAME/SET',
    payload: {
      UserName: username,
    },
  };
}

export function setTopCardType(topCardType) {
  return {
    type: 'TOP_CARD_TYPE/SET',
    payload: {
      top_card_type: topCardType,
    },
  };
}

export function setTopCardValue(topCardValue) {
  return {
    type: 'TOP_CARD_VALUE/SET',
    payload: {
      top_card_value: topCardValue,
    },
  };
}

export function setAuthValues(variableType, variableValue) {
  return {
    type: 'AUTH_VALUES/SET',
    payload: {
      [variableType]: variableValue,
    },
  };
}

export function updateProfileAPI(dataToSend = {}) {
  return async (dispatch, getState) => {
    const { MobileNo } = getState().authenticationReducer;
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetProfile,
      getState,
      dataToSend
    );
    if (json.status === 0) {
      return;
    }
    const userInfoJson = {
      first_name: json.data.first_name,
      last_name: json.data.last_name,
      speciality: json.data.user.specialty,
      city: json.data.user.locality,
      email: '',
      phone: json.data.mobile_no,
    };
    const encryptedUserDetails = applySaltEncryption(
      process.env.userDetailsEncrypt,
      JSON.stringify(userInfoJson)
    );
    dispatch(
      updateProfile(json.data, {
        flagSignup: 0,
        flagLogin: 0,
      })
    );
    dispatch({
      type: 'SAVE_ENCODED_USER_INFO',
      payload: { encryptedUserDetails },
    });
  };
}

export function backButtonHandler() {
  return (dispatch, getState) => {
    const { pathname, key: routeKey } = getState().router.location;
    if (routeKey === null) {
      let loggedinUser = '/home';
      let notLoggedinUser = '/';

      const matchingRoute = ROUTES_FOR_NAVIGATION.filter(eachRoute =>
        pathname.includes(eachRoute.name)
      );

      if (matchingRoute.length > 0) {
        const {
          loggedinUser: loggedRoute,
          notLoggedinUser: notLoggedRoute,
        } = matchingRoute[0];
        loggedinUser = loggedRoute;
        notLoggedinUser = notLoggedRoute;
      }

      const { OtpVerified } = getState().authenticationReducer;
      if (OtpVerified) {
        dispatch(push(loggedinUser));
      } else {
        dispatch(push(notLoggedinUser));
      }
    } else {
      dispatch(go(-1));
    }
    dispatch({
      type: 'BACK_BUTTON/CLICK',
      payload: {
        isBackButtonClicked: true,
      },
    });
  };
}

export function redirectUser() {
  return (dispatch, getState) => {
    const { location } = getState().router;
    dispatch(setRedirectUrl(location.pathname + location.search));
    dispatch(push('/login'));
  };
}

export function sendUTMCampaign() {
  return (dispatch, getState) => {
    const {
      utm_source: source,
      utm_medium: medium,
      utm_campaign: campaign,
    } = getState().authenticationReducer;
    if (source.length !== 0 || medium.length !== 0 || campaign.length !== 0) {
      dispatch({
        type: 'UTM_CAMPAIGN/NONE',
        payload: {
          utm_source: '',
          utm_medium: '',
          utm_campaign: '',
        },
      });
      api('post', consts.HostUrl + consts.UTMCampaign, getState, {
        utm_source: source,
        utm_medium: medium,
        utm_campaign: campaign,
      });
    }
  };
}

export function setRgFeed(rgFeedValue) {
  return {
    type: 'RG_FEED/SET',
    payload: {
      RGFeed: rgFeedValue,
    },
  };
}

export function loginViaFacebook(accessToken) {
  return async (dispatch, getState) => {
    const { pathname } = getState().router.location;
    const redirectUrl = pathname.includes('/login') ? '/home' : pathname;
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.LoginViaFacebook,
      getState,
      {
        access_token: accessToken,
        redirect_url: redirectUrl,
      }
    );
    if (json.status === 1) {
      // EXISTING_USER
      if (json.data.profile_exists) {
        dispatch({
          type: 'FB_EXISITING_USER',
          payload: {
            SessionId: json.data.session_id,
            RedirectUrl: '',
          },
        });
        dispatch(updateProfile(json.data.profile));
        dispatch(push(redirectUrl));
      } else {
        dispatch(push('/login'));
        dispatch({
          type: 'NEW_SIGNUP_FB',
          payload: {
            SessionId: json.data.session_id,
            RedirectUrl: redirectUrl,
            facebookSignUp: true,
          },
        });
      }
    }
  };
}

export function emptyTopCardTypeValue() {
  return {
    type: 'TOP_CARD_TYPE_VALUE/NONE',
    payload: {
      top_card_type: '',
      top_card_value: '',
    },
  };
}

export function updateAuthData(cookies) {
  return (dispatch, getState) => {
    const authReducer = getState().authenticationReducer;
    const authKeys = Object.keys(authReducer);
    let payload = authReducer;
    const updatedCookies = {
      sessionid: null,
      ...cookies,
    };

    authKeys.forEach(eachKey => {
      let keyValue = null;
      if (eachKey === 'SessionId' && updatedCookies.OtpVerified === 'true') {
        keyValue = updatedCookies[eachKey];
        if (keyValue === 'null') {
          keyValue =
            updatedCookies.sessionid === 'null'
              ? null
              : updatedCookies.sessionid;
        }
      } else {
        try {
          keyValue = JSON.parse(updatedCookies[eachKey]);
        } catch (error) {
          keyValue = updatedCookies[eachKey];
        }
      }
      payload = {
        ...payload,
        [eachKey]: keyValue,
      };
    });
    dispatch({
      type: 'SERVER_SESSION',
      payload,
    });
  };
}

export function getSessionId(regId) {
  return async (dispatch, getState) => {
    const params = { registration_id: regId };
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.GetSessionId,
      getState,
      params
    );
    const { SessionId } = getState().authenticationReducer;
    const dispatchParam = {
      RegistrationId: regId,
      SessionId,
    };
    if (SessionId === null || typeof SessionId === 'undefined') {
      dispatchParam.SessionId = json.session_id;
    }
    dispatch({
      type: 'GET_SESSION_REG_ID',
      payload: dispatchParam,
    });
  };
}

export function autoLogin(params) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.AutoLogin,
      getState,
      params
    );
    if (json.status === 0) {
      return;
    }
    dispatch(setRedirectUrl(params.redirect_url));
    dispatch(setSessionId(json.data.session_id));
    dispatch(setUsername(json.data.username));

    // For testing Auto login flow.
    // dispatch(setSessionId('t1xwwl0pxxkk0jdavf3cswde4y19l45v'));
    // dispatch(setUsername('tharsimer'));
    dispatch(updateProfileAPI());
    dispatch(doFirebaseWork());
  };
}

export function uploadUserImage(imageFile, imageUrl, onImageUploadSuccess) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'imagepost',
      consts.HostUrl + consts.UploadProfilePic,
      getState,
      imageFile
    );
    if (json.status === 0) {
      return;
    }
    const { profile: storeProfile } = getState().authenticationReducer;
    const newProfile = {
      ...storeProfile,
      user: {
        ...storeProfile.user,
        image: imageUrl,
        profile_pic: imageUrl,
      },
    };
    dispatch(updateProfile(newProfile));
    onImageUploadSuccess();
  };
}

function pushTokenWork() {
  return (dispatch, getState) => {
    const isTokenNotSent =
      typeof window.localStorage.pushTokenSent === 'undefined' ||
      typeof Cookies.get('pushTokenSent') === 'undefined';
    const { RegistrationId } = getState().authenticationReducer;
    if (
      isTokenNotSent &&
      RegistrationId !== null &&
      typeof RegistrationId !== 'undefined'
    ) {
      dispatch(doPushTokenWork(true, RegistrationId));
    }
  };
}

export function alreadyLoggedInUserWork(isServer = false, cookies = null) {
  return async dispatch => {
    if (isServer) {
      dispatch(updateAuthData(cookies));
      const verification = await dispatch(checkVerificationStatus(false));
      if (verification) {
        await dispatch(updateProfileAPI());
      }
    } else {
      dispatch(sendUTMCampaign());
      dispatch(doFirebaseWork());
    }
  };
}

export function serverSessionIdWork(sessionId) {
  return async dispatch => {
    dispatch(setSessionId(sessionId));
    await dispatch(updateProfileAPI());
  };
}

export function verifiedUserWork(shouldRedirectAfterLogin) {
  return dispatch => {
    dispatch(checkVerificationStatus(shouldRedirectAfterLogin));
    dispatch(updateProfileAPI());
    dispatch(sendUTMCampaign());
    dispatch(doFirebaseWork());
  };
}

function loginUserAfterOtp({
  profile,
  username,
  granted_access: grantedAccess,
}) {
  return dispatch => {
    dispatch(updateProfile(profile));
    dispatch(verifiedUserWork(true));
    dispatch(pushTokenWork());
    Mixpanel.track('WebNewSignUpLogin', {
      action: 'otp_success',
    });
    Mixpanel.identify(profile.distinct_id);
    Mixpanel.people.set({
      $last_web_login: new Date(),
      username,
      $first_name: profile.user.first_name,
      $last_name: profile.user.last_name,
      $email: profile.user.email,
      LeaderboardScore: profile.leaderboard_score,
      access: grantedAccess ? 'login' : 'pending',
      speciality: profile.user.speciality,
    });
    Mixpanel.register({
      first_name: profile.user.first_name,
      last_name: profile.user.last_name,
      speciality: profile.user.speciality,
      username: profile.user.username,
      city: profile.user.locality,
      leaderboardscore: profile.leaderboard_score,
      uid: profile.user.uid,
    });
    ReactGA.event({
      category: 'User',
      action: 'Created an Account',
    });
  };
}

export function verifyOTP(requestData) {
  return async (dispatch, getState) => {
    const { oneTapLoginIdToken } = getState().authenticationReducer;
    let payload = { ...requestData };
    // When user exists send google one tap id token in login api.
    // this is for old usercases when email address of user is not added.
    if (oneTapLoginIdToken) {
      payload = { ...requestData, id_token: oneTapLoginIdToken };
    }
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.Login,
      getState,
      payload
    );
    // otp error
    if (json.status === 0) {
      if (requestData.signup_params) {
        Mixpanel.track('WebNewSignUpLogin', {
          action: 'register_invalid_otp_error',
        });
      } else {
        Mixpanel.track('WebNewSignUpLogin', {
          action: 'invalid_otp',
        });
      }
      dispatch(invalidOtp(json.message));
      return;
    }

    // new user signup
    if (json.data.profile_exists === 0) {
      Mixpanel.track('WebNewSignUpLogin', {
        action: 'register_otp_success',
      });
      const { facebookSignup, RedirectUrl } = getState().authenticationReducer;
      dispatch({
        type: 'NEW_USER',
        payload: {
          RedirectUrl: '',
          SessionId: json.data.session_id,
          flagSignUp: 2,
        },
      });
      if (facebookSignup) {
        if (RedirectUrl !== null && RedirectUrl.length > 0) {
          dispatch(push(RedirectUrl));
        } else {
          dispatch(push('/home'));
        }
      } else {
        dispatch(push('/signup/details'));
      }
      return;
    }

    // old user, login successful
    dispatch(loginUserAfterOtp(json.data));
  };
}

export function hashParamWork(hashValue = '') {
  return dispatch => {
    if (hashValue.length > 0) {
      const hashQuery = hashValue.slice(2).split('/');
      dispatch(setTopCardType(hashQuery[0]));
      dispatch(setTopCardValue(hashQuery[1]));
    } else {
      // This action type is not used. Action must dispatch a plain object with object property type.
      dispatch({
        type: 'HASH_VALUE_EMPTY',
      });
    }
  };
}

export function setDrType(doctorType) {
  return {
    type: 'DOCTOR_TYPE/SET',
    payload: {
      doctorType,
      specialtyType: null,
    },
  };
}

export function setSpecialtyType(specialtyType) {
  return {
    type: 'SPECIALTY_TYPE/SET',
    payload: {
      specialtyType,
    },
  };
}

export function signupUser(requestData) {
  return async (dispatch, getState) => {
    Mixpanel.track('WebNewSignUpLogin', {
      action: 'i_am_done_click',
    });
    const {
      RedirectUrl,
      doctorType,
      specialtyType,
    } = getState().authenticationReducer;
    const specialty = [];
    specialty.push(doctorType);
    specialty.push(specialtyType);
    let sendingData = {
      ...requestData,
      redirect_url: RedirectUrl,
      specialty_data: JSON.stringify(specialty),
    };
    const { oneTapLoginIdToken } = getState().authenticationReducer;
    // If user exists then send google one tap id token in login api.
    // This is to capture email id for existing users if not already added.
    if (oneTapLoginIdToken) {
      sendingData = {
        ...sendingData,
        ...{ id_token: oneTapLoginIdToken },
      };
    }
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.SignUp,
      getState,
      sendingData
    );
    if (json.status === 0) {
      Mixpanel.track('WebNewSignUpLogin', {
        action: 'i_am_done_error',
      });
      dispatch({
        type: 'USER/LOGOUT',
      });
      return;
    }
    dispatch(updateProfile(json.data.profile));
    const MixpanelId = Mixpanel.get_distinct_id();
    api('get', consts.HostUrl + consts.MainApi, getState, {
      distinct_id: MixpanelId,
    });
    Mixpanel.identify(MixpanelId);
    Mixpanel.people.set({
      username: json.data.username,
      $first_name: json.data.profile.user.first_name,
      $last_name: json.data.profile.user.last_name,
      $email: json.data.profile.user.email,
      LeaderboardScore: json.data.profile.leaderboard_score,
      access: json.data.granted_access.verification_status,
    });
    Mixpanel.track('WebNewSignUpLogin', {
      action: 'i_am_done_success',
    });
    await dispatch(checkVerificationStatus(true));
    await dispatch(updateProfileAPI());
    dispatch(pushTokenWork());
    dispatch(sendUTMCampaign());
    dispatch(doFirebaseWork());
  };
}

export function clearAuthAction() {
  return {
    type: 'CLEAR_AUTH_ACTION',
  };
}

export function getRgSession(headers) {
  return async (dispatch, getState) => {
    const extrasForRequest = { headers };
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.CrossSession,
      getState,
      {},
      extrasForRequest
    );
    if (json.status === 0) {
      return null;
    }
    dispatch(setRgFeed(true));
    return json.data.session_id;
  };
}

function setOneTapIdToken(idToken) {
  return {
    type: 'ONE_TAP/SET_ID_TOKEN',
    payload: { oneTapLoginIdToken: idToken },
  };
}

export function oneTapLogin(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.oneTapSignIn,
      getState,
      requestData
    );
    // If user with gmail adress does not exist then redirect to login screen
    if (json.status === 0) {
      if (json.message === 'User with this email does not exist') {
        dispatch(setOneTapIdToken(requestData.id_token));
        dispatch(push('/login'));
        return;
      }
    }
    const responseData = {
      ...json.data,
      ...requestData,
    };
    // if_data_exists means does data exist in backend, thus is a user registered or not
    if (responseData.username && responseData.session_id) {
      dispatch(setSessionId(responseData.session_id));
      dispatch(loginUserAfterOtp(json.data));
    } else {
      dispatch(push('/login'));
    }
  };
}
