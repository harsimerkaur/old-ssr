import React, { useReducer, useEffect, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import Loadable from 'react-loadable';
import IntlTelInput from '../IntlTelInput';
import FacebookLogin from '../FacebookLogin';
import CurofyFriends from '../CurofyFriends';
import { useOtpGenerationFailed } from './helpers';
import {
  checkVerificationStatus,
  updateProfileAPI,
  loginUser,
} from '../../actions/authentication';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/loginnewfb.css';
import TermsAndPrivacyPolicy from './Terms-and-privacy-policy';

const StoreLinks = Loadable({
  loader: () => import(/* webpackChunkName: "storelinks" */ '../StoreLinks'),
  loading: () => null,
  modules: ['../StoreLinks'],
  webpack: () => [require.resolveWeak('../StoreLinks')],
});

function getInitialState(phno) {
  return {
    countryCode: null,
    mobileNo: typeof phno === 'undefined' ? null : phno,
    displayError: false,
    value: typeof phno === 'undefined' ? '' : phno,
    clickedRegister: false,
    errorMessage: '',
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'OTP_GENERATION_FAILED':
      return {
        ...state,
        errorMessage: action.payload,
        clickedRegister: false,
      };
    case 'CHANGE_MOBILE_INPUT': {
      const { countryCode, inputNumber } = action.payload;
      return {
        ...state,
        countryCode,
        mobileNo: inputNumber,
        value: inputNumber,
        clickedRegister: false,
        errorMessage: '',
        displayError: false,
      };
    }
    case 'SUBMIT_LOCAL_ERROR':
      return {
        ...state,
        displayError: true,
      };
    case 'SUBMIT_LOGIN_PROCESS':
      return {
        ...state,
        clickedRegister: true,
      };
    default:
      return state;
  }
}

const LoginNewFb = () => {
  const { OtpVerified, phno, facebookSignUp } = useSelector(
    store => store.authenticationReducer
  );
  const [state, redDispatch] = useReducer(reducer, getInitialState(phno));
  const dispatch = useDispatch();
  const isMobileViewport = useIsMobile();
  useOtpGenerationFailed(redDispatch);

  const {
    errorMessage,
    displayError,
    clickedRegister,
    value,
    countryCode,
    mobileNo,
  } = state;

  useEffect(() => {
    if (OtpVerified) {
      dispatch(checkVerificationStatus());
      dispatch(updateProfileAPI({}));
      dispatch(push('/home'));
    } else {
      Mixpanel.track('WebNewSignUpLogin', { action: 'login_screen_shown' });
    }
  }, [OtpVerified]);

  function changeInputHandler(countryData, inputNumber) {
    redDispatch({
      type: 'CHANGE_MOBILE_INPUT',
      payload: {
        countryCode: `+${countryData.dialCode}`,
        inputNumber,
      },
    });
  }

  function submitLogin(event) {
    event.preventDefault();
    if (clickedRegister) {
      return;
    }
    if (value === '' || value.length === 0) {
      redDispatch({
        type: 'SUBMIT_LOCAL_ERROR',
      });
      return;
    }
    const communicationData = {
      country_code: countryCode,
      mobile_no: mobileNo,
    };
    dispatch(loginUser(communicationData));
    redDispatch({
      type: 'SUBMIT_LOGIN_PROCESS',
    });
    Mixpanel.track('WebNewSignUpLogin', {
      action: 'mobile_get_started',
      screen: 'login',
      ...communicationData,
    });
  }

  // preference to mobile number not filled
  const elseMessage = errorMessage.length > 0 ? errorMessage : '';
  const errorMessageToShow = displayError ? 'Mobile number empty' : elseMessage;

  return (
    <div className="user-reg-details-section clearfix padding_all_30">
      <div>
        <h1 className="header-text-top-bold" style={{ marginBottom: '4px' }}>
          Welcome Doctor,
        </h1>
        <h2 className="header-text-top" style={{ marginBottom: '20px' }}>
          Enter your mobile no to continue
        </h2>
      </div>
      <CurofyFriends />
      <div className="login-new">
        <form onSubmit={submitLogin}>
          <div style={{ marginBottom: '16px' }}>
            <IntlTelInput
              onPhoneNumberChange={changeInputHandler}
              defaultValue={phno || ''}
              errorMessage={errorMessageToShow}
            />
          </div>
          <div>
            {clickedRegister ? (
              <button type="button" className="buttonload">
                <i className="fa fa-refresh fa-spin" />
                &nbsp; &nbsp; Loading
              </button>
            ) : (
              <button type="submit" className="get-btn">
                Get Started
              </button>
            )}
          </div>
        </form>
      </div>
      <TermsAndPrivacyPolicy />
      {!facebookSignUp && (
        <Fragment>
          <div>
            <div style={{ textAlign: 'center', paddingBottom: '10px' }}>
              <img
                src="https://media.curofy.com/bd1c992ad80e07c1ebaf411d27e61c86.jpg"
                className="or-text-image"
                alt="OR seperator"
              />
            </div>
          </div>
          <div style={{ marginTop: '10px' }}>
            <FacebookLogin />
          </div>
        </Fragment>
      )}
      {isMobileViewport && <StoreLinks type="loginpage" />}
    </div>
  );
};

export default LoginNewFb;
