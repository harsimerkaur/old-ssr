const initialState = {
  citySpecialty: {},
  doctorSearch: {},
  actionType: '',
};

export default function doctorsReducer(state = initialState, action) {
  switch (action.type) {
    case 'FETCHED_CITY_SPECIALTY_LIST':
      return {
        ...state,
        citySpecialty: action.payload,
        actionType: action.type,
      };
    case 'FETCHED_DOCTOR_SEARCH_LIST':
      return {
        ...state,
        doctorSearch: action.payload,
        actionType: action.type,
      };
    case 'NO_CITY_SPECIALTY_LIST':
    case 'NO_DOCTOR_SEARCH_LIST':
      return {
        ...state,
        actionType: action.type,
      };
    case 'EMPTY_DOCTORS_ACTION':
      return {
        ...state,
        actionType: '',
      };
    case 'EMPTY_DOCTORS_DATA':
      return initialState;
    default:
      return state;
  }
}
