const initialState = {
  newNotifications: {
    0: {},
    1: {},
    2: {},
  },
  count: 0,
  notif_tabs: [
    { name: 'IMPORTANT', type: 1 },
    { name: 'OTHERS', type: 0 },
    { name: 'MILESTONES', type: 2 },
  ],
  emptyNotif: false,
  lastNotifId: 0,
  notificationArray: {
    0: [],
    1: [],
    2: [],
  },
};

export default function notificationReducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_NOTIFICATION_TABS':
    case 'NEW_UNREAD_NOTIF':
    case 'EMPTY_NOTIFICATIONS':
      return {
        ...state,
        ...action.payload,
      };
    case 'NOTIFICATION_ARRAY': {
      const { notificationType, notifications } = action.payload;
      return {
        ...state,
        notificationArray: {
          ...state.notificationArray,
          [notificationType]: notifications,
        },
      };
    }
    case 'NEW_NOTIFICATIONS': {
      const { notificationType, newNotifications } = action.payload;
      return {
        ...state,
        newNotifications: {
          ...state.newNotifications,
          [notificationType]: newNotifications,
        },
      };
    }
    default:
      return state;
  }
}
