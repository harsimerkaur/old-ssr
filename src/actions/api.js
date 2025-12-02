import axios from 'axios';
import { DEVICE_ID } from '../utils/appConstants';

const instance = axios.create();

const transformRequest = (jsonData = {}) =>
  Object.entries(jsonData)
    .map(x => `${encodeURIComponent(x[0])}=${encodeURIComponent(x[1])}`)
    .join('&');

instance.interceptors.response.use(
  response => {
    if (response.status !== 200) {
      return {
        ...response,
        data: {
          status: 0,
          message: 'Login please',
        },
      };
    }
    return response;
  },
  error => Promise.reject(error)
);

function api(method, url, getState, data = {}, extras = {}) {
  let getSessionId = getState().authenticationReducer.SessionId;
  let getUsername = getState().authenticationReducer.UserName;

  if (
    getSessionId === undefined ||
    getSessionId === 'null' ||
    typeof getSessionId === 'undefined' ||
    getSessionId === null
  ) {
    getSessionId = null;
  }

  if (
    getUsername === undefined ||
    getUsername === 'null' ||
    typeof getUsername === 'undefined' ||
    getUsername === null
  ) {
    getUsername = null;
  }

  // not used while sending imagepost request, in case of profile pic update
  const sendingData = {
    ...data,
    session_id: getSessionId,
    username: getUsername,
  };

  const headers = {
    ...(extras.headers || {}),
    'X-SESSIONID': getSessionId,
    // 'X-SESSIONID': '2qzfq1o95w2acmsd35klundi0vtyr7r0', // For testing.
    USERNAME: getUsername,
    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8;',
    'X-DEVICE': DEVICE_ID,
  };

  let options = {};

  if (method === 'get') {
    options = {
      method: 'GET',
      params: sendingData,
      headers,
      url,
    };
  } else if (method === 'post') {
    options = {
      method: 'POST',
      data: sendingData,
      transformRequest: jsonData => transformRequest(jsonData),
      headers,
      url,
    };
  } else if (method === 'quizget') {
    options = {
      method: 'GET',
      params: sendingData,
      transformRequest: jsonData => transformRequest(jsonData),
      headers,
      url,
    };
  } else if (method === 'quizpost') {
    options = {
      method: 'POST',
      data: sendingData,
      transformRequest: jsonData => transformRequest(jsonData),
      headers,
      url,
    };
  } else if (method === 'imagepost') {
    options = {
      method: 'POST',
      data,
      headers,
      url,
    };
  } else {
    options = {
      method: 'POST',
      data: sendingData.image,
      headers: {
        ...headers,
        ID: sendingData.id,
        'X-INDEX': sendingData.index,
        HD: sendingData.hd,
      },
      url,
    };
  }

  return instance(options).catch(err => console.error(err));
}

export default api;
