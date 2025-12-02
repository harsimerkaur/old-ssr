const initialState = {
  shouldShowLoginTasks: true,
  showPhoneBookFriends: true,
  showAddNotification: true,
  showProfilePicture: true,
  phoneBookList: [],
};

export default function loginTasksReducer(state = initialState, action) {
  switch (action.type) {
    case 'CHANGE_LOGIN_TASK_TYPE':
    case 'SHOULD_SHOW_LOGIN_TASKS':
    case 'FETCHED_PHONEBOOK_LIST':
    case 'FOLLOWED_PHONEBOOK_USER':
    case 'FOLLOWED_ALL_PHONEBOOK_USERS':
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
}
