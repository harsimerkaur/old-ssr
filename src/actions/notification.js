import Cookies from 'js-cookie';
import api from './api';
import consts from '../constants/ApiConstants';
import { defaultFirebase, fireDatabase, fireAuth } from '../firebase';
import { Mixpanel } from '../mixpanel';
import { getSessionId } from './authentication';
import { timeConverter } from '../helpers/helperFunctions';

export function clearNotificationCount() {
  return (dispatch, getState) => {
    fireDatabase
      .ref(`users/${getState().authenticationReducer.UserName}`)
      .child('/notifications_extra/notifications_extra')
      .update({ new_notifications_count: 0 });
    dispatch({
      type: 'NEW_UNREAD_NOTIF',
      payload: {
        count: 0,
      },
    });
  };
}

export function doPushTokenWork(defaultId = true, defaultValue = null) {
  return async (dispatch, getState) => {
    const { RegistrationId } = getState().authenticationReducer;
    const params = {
      registration_id: defaultId ? RegistrationId : defaultValue,
      device: 4,
    };
    await api('post', consts.HostUrl + consts.PushToken, getState, params);
    Cookies.set('pushTokenSent', true, { expires: 365 });
    window.localStorage.pushTokenSent = true;
  };
}

function getNotificationCount() {
  return (dispatch, getState) => {
    const { UserName } = getState().authenticationReducer;
    fireDatabase
      .ref(`users/${UserName}/notifications_extra`)
      .on('value', snapshot => {
        if (snapshot.val() === null) {
          return;
        }
        const { notifications_extra: notificationsExtra } = snapshot.val();
        if (
          Object.prototype.hasOwnProperty.call(
            notificationsExtra,
            'new_notifications_count'
          )
        ) {
          dispatch({
            type: 'NEW_UNREAD_NOTIF',
            payload: {
              count: notificationsExtra.new_notifications_count,
            },
          });
        }
      });
  };
}

function getNotificationTabs() {
  return dispatch => {
    fireDatabase.ref('notif_tabs').on('value', snapshot => {
      dispatch({
        type: 'SET_NOTIFICATION_TABS',
        payload: {
          notif_tabs: snapshot.val(),
        },
      });
    });
  };
}

function loginToFirebase() {
  return async dispatch => {
    const noExist =
      Boolean(Cookies.get('FirebaseTokenExist')) === false ||
      window.localStorage.getItem('FirebaseTokenExist') === null;
    if (noExist) {
      Cookies.set('FirebaseTokenExist', true, { expires: 365 });
      try {
        await fireAuth.signInWithCustomToken(Cookies.get('FirebaseToken'));
      } catch (error) {
        console.log('failed to sign in with token', error);
        return;
      }
    }
    dispatch(getNotificationCount());
    dispatch(getNotificationTabs());
  };
}

function getFirebaseToken() {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.GetFirebaseToken,
      getState
    );
    Cookies.set('FirebaseToken', json.data.firebase_token, { expires: 365 });
    dispatch(loginToFirebase());
  };
}

export function doFirebaseWork() {
  return dispatch => {
    // Get firebase token if user is logged in and its empty in local storage
    const noToken =
      Boolean(Cookies.get('FirebaseToken')) === false &&
      window.localStorage.getItem('FirebaseToken') === null;
    if (noToken) {
      dispatch(getFirebaseToken());
    } else {
      dispatch(loginToFirebase());
    }
  };
}

function sendTokenToServer(token) {
  return (dispatch, getState) => {
    const { OtpVerified } = getState().authenticationReducer;
    if (OtpVerified) {
      dispatch({
        type: 'GET_SESSION_REG_ID',
        payload: {
          RegistrationId: token,
        },
      });
      dispatch(doPushTokenWork(false, token));
    } else {
      dispatch(getSessionId(token));
    }
  };
}

function getToken() {
  return dispatch => {
    const messaging = defaultFirebase.messaging();
    messaging
      .getToken()
      .then(currentToken => {
        if (currentToken) {
          console.log(currentToken);
          // dispatch(sendTokenToServer(currentToken));
        } else {
          console.log(
            'No Instance ID token available. Request permission to generate one.'
          );
        }
      })
      .catch(err => {
        console.log('An error occurred while retrieving token.', err);
      });
  };
}

export function requestPermission(onAllowed = () => {}, onBlocked = () => {}) {
  return dispatch => {
    Mixpanel.track('WebChromeNotificationPopUp', {
      action: 'shown',
    });
    Notification.requestPermission()
      .then(() => {
        dispatch(getToken());
        onAllowed();
        Mixpanel.track('WebChromeNotificationPopUp', {
          action: 'click',
          button_click: 'allowed',
        });
        console.log('Notification permission granted.');
      })
      .catch(err => {
        onBlocked();
        Mixpanel.track('WebChromeNotificationPopUp', {
          action: 'click',
          button_click: 'not_allowed',
        });
        console.log('Unable to get permission to notify.', err);
      });
  };
}

// {id1: {data}, id2: {data}}
function setFirstFirebaseNotifications(notificationData, notificationType) {
  return dispatch => {
    let newNotifications = {};
    if (parseInt(notificationType, 10) === 2) {
      newNotifications = { 0: notificationData };
    } else {
      notificationData.forEach(singleNotification => {
        const datetime = timeConverter(singleNotification.unix_timestamp)[0];
        const notificationsForDatetime = Object.prototype.hasOwnProperty.call(
          newNotifications,
          datetime
        )
          ? newNotifications[datetime]
          : [];
        newNotifications = {
          ...newNotifications,
          [datetime]: [...notificationsForDatetime, singleNotification],
        };
      });
    }
    dispatch({
      type: 'NEW_NOTIFICATIONS',
      payload: {
        notificationType,
        newNotifications,
      },
    });
    dispatch({
      type: 'NOTIFICATION_ARRAY',
      payload: {
        notificationType,
        notifications: notificationData,
      },
    });
  };
}

function getLastNotifId(getState, notificationType) {
  if (notificationType === 2) {
    return 0;
  }
  const notificationsForType = getState().notificationReducer.notificationArray[
    notificationType
  ];
  if (
    !notificationsForType ||
    (notificationsForType && notificationsForType.length === 0)
  ) {
    return 0;
  }
  return notificationsForType.slice(-1)[0].notification_id;
}

export function getNotifications(
  notificationType = 1,
  page = 0,
  firstTimeCall = true
) {
  return async (dispatch, getState) => {
    const params = {
      page,
      last_notification_id: firstTimeCall
        ? 0
        : getLastNotifId(getState, notificationType),
      type: notificationType,
      firstcall: firstTimeCall,
    };
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetNotifications,
      getState,
      params
    );
    if (json.status === 0) {
      return;
    }
    const { notifications: newNotifications } = json.data;
    const isEmptyNotifications = newNotifications.length === 0;
    const { notificationArray } = getState().notificationReducer;
    dispatch({
      type: 'EMPTY_NOTIFICATIONS',
      payload: {
        emptyNotif: isEmptyNotifications,
        notificationArray: firstTimeCall ? [] : notificationArray,
      },
    });
    if (isEmptyNotifications) {
      return;
    }
    const notificationsForType = [
      ...(firstTimeCall ? [] : notificationArray[notificationType]),
      ...newNotifications,
    ];
    dispatch(
      setFirstFirebaseNotifications(notificationsForType, notificationType)
    );
  };
}

// function initializeFirebaseonSWRegistration(registration) {
//   return dispatch => {
//     const { publicVapidKey } = process.env.FIREBASE_CONFIG;
//     messaging.useServiceWorker(registration);
//     messaging.usePublicVapidKey(publicVapidKey);
//     messaging.onMessage(() => {});
//     messaging.onTokenRefresh(() => {
//       dispatch(getToken());
//     });
//   };
// }
