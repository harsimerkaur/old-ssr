import api from './api';
import consts from '../constants/ApiConstants';

export function dispatchLoginTasks(taskNames, taskType) {
  return {
    type: 'CHANGE_LOGIN_TASK_TYPE',
    payload: {
      [taskNames[taskType]]: false,
    },
  };
}

export function showLoginTasks() {
  return {
    type: 'SHOULD_SHOW_LOGIN_TASKS',
    payload: {
      shouldShowLoginTasks: false,
    },
  };
}

export function fetchedPhoneBookList(phoneBookList) {
  return {
    type: 'FETCHED_PHONEBOOK_LIST',
    payload: {
      phoneBookList,
    },
  };
}

export function followUserWithUsername(toFollow) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.FollowUser,
      getState,
      {
        uname: toFollow,
      }
    );
    if (json.status === 0) {
      return;
    }
    const { phoneBookList } = getState().loginTasksReducer;
    const newList = phoneBookList.map(x => {
      if (x.username === toFollow) {
        return {
          ...x,
          is_following: true,
        };
      }
      return x;
    });
    dispatch({
      type: 'FOLLOWED_PHONEBOOK_USER',
      payload: {
        phoneBookList: newList,
      },
    });
  };
}

export function followAllPhoneBookFriends() {
  return (dispatch, getState) => {
    api('get', consts.HostUrl + consts.FollowAllPhoneBookFriends, getState);
    const { phoneBookList } = getState().loginTasksReducer;
    const newList = phoneBookList.map(x => {
      return {
        ...x,
        is_following: true,
      };
    });
    dispatch({
      type: 'FOLLOWED_ALL_PHONEBOOK_USERS',
      payload: {
        phoneBookList: newList,
      },
    });
  };
}
