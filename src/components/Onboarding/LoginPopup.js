import React, { useEffect, useReducer, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import IntlTelInput from '../IntlTelInput';
import CrossIcon from '../CrossIcon';
import FacebookLogin from '../FacebookLogin';
import StoreLinks from '../StoreLinks';
import { loginUser } from '../../actions/authentication';
import { KEY_CODES } from '../../constants/AppConstants';
import { useOtpGenerationFailed, useActionChange } from './helpers';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/discussioncard-login.css';
import TermsAndPrivacyPolicy from './Terms-and-privacy-policy';

function getInitialState(phno) {
  return {
    countryCode: null,
    mobileNo: phno || null,
    displayError: false,
    value: phno || '',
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

const LoginPopup = ({
  action,
  canClosePopup = true,
  togglePopup,
  howToLogin = ['fb', 'phone'],
  fbLoginText = 'Login with Facebook',
  redirectionPath = '',
}) => {
  const { OtpVerified, facebookSignUp, phno } = useSelector(
    store => store.authenticationReducer
  );
  const { location } = useSelector(store => store.router);
  const dispatch = useDispatch();
  const [state, redDispatch] = useReducer(reducer, getInitialState(phno));
  useOtpGenerationFailed(redDispatch);
  useActionChange();

  const redirectUrl =
    redirectionPath.length > 0 ? redirectionPath : location.pathname;

  const {
    errorMessage,
    displayError,
    clickedRegister,
    value,
    countryCode,
    mobileNo,
  } = state;
  const canLoginViaPhone = howToLogin.includes('phone');
  const canLoginViaFb =
    howToLogin.includes('fb') &&
    !facebookSignUp &&
    typeof window.FB !== 'undefined';
  // preference to mobile number not filled
  const elseMessage = errorMessage.length > 0 ? errorMessage : '';
  const errorMessageToShow = displayError ? 'Mobile number empty' : elseMessage;

  useEffect(() => {
    if (OtpVerified) {
      return;
    }
    Mixpanel.track('WebNewSignUpLogin', { action: 'login_screen_shown' });
    return () => {
      Mixpanel.track('WebNewSignUpLogin', {
        action: 'popup_screen_removed',
        source: action,
      });
    };
  }, []);

  useEffect(() => {
    function handleEscapePress(event) {
      if (event.keyCode === KEY_CODES.ESC) {
        if (canClosePopup) {
          togglePopup();
        }
      }
    }
    // check for escape press
    document.addEventListener('keyup', handleEscapePress);
    return () => {
      document.removeEventListener('keyup', handleEscapePress);
    };
  }, []);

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
    dispatch(loginUser({ ...communicationData, redirect_url: redirectUrl }));
    redDispatch({
      type: 'SUBMIT_LOGIN_PROCESS',
    });
    Mixpanel.track('WebNewSignUpLogin', {
      action: 'mobile_get_started',
      screen: 'login-popup',
      ...communicationData,
    });
  }

  function changeInputHandler(countryData, inputNumber) {
    redDispatch({
      type: 'CHANGE_MOBILE_INPUT',
      payload: {
        countryCode: `+${countryData.dialCode}`,
        inputNumber,
      },
    });
  }

  function closePopup(event) {
    event.stopPropagation();
    if (canClosePopup) {
      togglePopup();
    }
  }

  if (canLoginViaPhone === false && canLoginViaFb === false) {
    return null;
  }

  return (
    <section onClick={e => e.stopPropagation()}>
      <input
        type="checkbox"
        id="login-popup-checkbox"
        defaultChecked={action.length > 0}
      />

      <div className="login-popup-overlay" onClick={closePopup} />

      <div className="login-popup-modal">
        {canClosePopup && (
          <button className="svg-button" onClick={closePopup}>
            <CrossIcon />
          </button>
        )}
        <div className="login-popup-modal-content">
          <header>
            <h1 className="header-text-top-bold">To {action},</h1>
            <h1 className="header-text-top-bold">please create an account.</h1>
            {canLoginViaPhone && (
              <h2 className="header-text-top">
                Enter your mobile no to continue
              </h2>
            )}
          </header>
          {canLoginViaPhone && (
            <Fragment>
              <div className="login-new">
                <form onSubmit={submitLogin}>
                  <div style={{ marginBottom: '12px' }}>
                    <IntlTelInput
                      onPhoneNumberChange={changeInputHandler}
                      defaultValue={value}
                      errorMessage={errorMessageToShow}
                    />
                  </div>

                  {clickedRegister ? (
                    <button className="buttonload">
                      <i className="fa fa-refresh fa-spin" />
                      &nbsp; &nbsp; Loading
                    </button>
                  ) : (
                    <button type="submit" className="get-btn">
                      Get Started
                    </button>
                  )}
                </form>
              </div>
              <TermsAndPrivacyPolicy />
            </Fragment>
          )}
          {canLoginViaPhone && canLoginViaFb && (
            <div style={{ textAlign: 'center', paddingBottom: '24px' }}>
              <img
                src="https://media.curofy.com/bd1c992ad80e07c1ebaf411d27e61c86.jpg"
                className="or-text-image"
                alt="OR seperator"
              />
            </div>
          )}
          {canLoginViaFb && <FacebookLogin loginText={fbLoginText} />}
          <StoreLinks type="loginpopup" />
        </div>
      </div>
    </section>
  );
};

export default LoginPopup;
