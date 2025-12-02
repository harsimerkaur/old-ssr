export const extrasInitial = {
  actionType: '',
  RedirectUrl: '',
  errorMessage: '',
  utm_source: '',
  utm_medium: '',
  utm_campaign: '',
  phno: null,
  top_card_type: '',
  top_card_value: '',
  RGFeed: false,
};

export const initialState = {
  SessionId: null,
  UserName: null,
  MobileNo: null,
  CountryCode: null,
  profile: {},
  facebookSignUp: false,
  OtpVerified: false,
  RegistrationId: null,
  grantedAccess: 1,
  notworking: 1,
  flagLogin: 0,
  flagSignUp: 0,
  isMoreTabClicked: false,
  isBackButtonClicked: false,
  tagList: {},
  doctorType: null,
  specialtyType: null,
  ...extrasInitial,
  oneTapLoginIdToken: '',
  pendingQuiz: '',
  signUpEmailError: '',
  encryptedUserDetails: '',
};

export default function authenticationReducer(state = initialState, action) {
  switch (action.type) {
    case 'OTP/GENERATION_FAILED':
    case 'OTP/INVALID':
      return {
        ...state,
        errorMessage: action.payload,
        actionType: action.type,
      };
    case 'OTP/WAIT':
    case 'OTP/NEW_SIGNUP':
    case 'SHOW_QUIZ_OTP_FORM':
    case 'SAVE_ENCODED_USER_INFO':
      return {
        ...state,
        ...action.payload,
        errorMessage: '',
        actionType: action.type,
      };
    case 'PROFILE/UPDATE':
    case 'GRANTED_ACCESS':
    case 'SESSION_ID/SET':
    case 'USERNAME/SET':
    case 'TAG_LIST/SET':
    case 'AUTH_VALUES/SET':
    case 'REDIRECT_URL/SET':
    case 'MORE_TAB/CLICK':
    case 'BACK_BUTTON/CLICK':
    case 'UTM_CAMPAIGN/NONE':
    case 'RG_FEED/SET':
    case 'TOP_CARD_TYPE/SET':
    case 'TOP_CARD_VALUE/SET':
    case 'TOP_CARD_TYPE_VALUE/NONE':
    case 'SERVER_SESSION':
    case 'NEW_SIGNUP_FB':
    case 'GET_SESSION_REG_ID':
    case 'DOCTOR_TYPE/SET':
    case 'SPECIALTY_TYPE/SET':
    case 'NEW_USER':
    case 'FB_EXISITING_USER':
    case 'ONE_TAP/SET_ID_TOKEN':
    case 'SIGNUP_DETAILS/ERROR':
      return {
        ...state,
        ...action.payload,
      };
    case 'REDIRECT_URL/NONE':
      return {
        ...state,
        RedirectUrl: initialState.RedirectUrl,
      };
    case 'USER/LOGOUT':
      return initialState;
    case 'CLEAR_AUTH_ACTION':
    case 'REDIRECT/LOGIN':
      return {
        ...state,
        actionType: '',
      };
    default:
      return state;
  }
}
