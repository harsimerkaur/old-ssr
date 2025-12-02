const initialState = {
  isLoadingList: true,
  eventsObject: {},
  isLoadingDetail: true,
};

export default function eventReducer(state = initialState, action) {
  switch (action.type) {
    case 'REQUEST/MEDICAL_EVENTS_LIST':
      return {
        ...state,
        isLoadingList: true,
      };
    case 'RECEIVE/MEDICAL_EVENTS_LIST':
      return {
        ...initialState,
        isLoadingList: false,
        eventsObject: action.payload,
      };
    case 'REQUEST/MEDICAL_EVENTS_DETAIL':
      return {
        ...state,
        isLoadingDetail: true,
      };
    case 'RECEIVE/MEDICAL_EVENTS_DETAIL': {
      const eventsObject = {
        ...state.eventsObject,
        ...action.payload,
      };
      return {
        ...initialState,
        isLoadingDetail: false,
        eventsObject,
      };
    }
    case 'REGISTERING/MEDICAL_EVENTS_DETAIL': {
      const eventId = action.payload;
      const eventsObject = {
        ...state.eventsObject,
        [eventId]: {
          ...state.eventsObject[eventId],
          registering: true,
        },
      };
      return {
        ...state,
        eventsObject,
      };
    }
    case 'REGISTERED/MEDICAL_EVENTS_DETAIL': {
      const eventId = action.payload;
      const eventsObject = {
        ...state.eventsObject,
        [eventId]: {
          ...state.eventsObject[eventId],
          is_registered: true,
          registering: false,
          registration_count:
            state.eventsObject[eventId].registration_count + 1,
        },
      };
      return {
        ...state,
        eventsObject,
      };
    }
    default:
      return state;
  }
}
