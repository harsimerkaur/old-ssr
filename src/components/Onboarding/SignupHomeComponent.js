import React, { useReducer } from 'react';
import { useDispatch } from 'react-redux';
import IntlTelInput from '../IntlTelInput';
import FacebookLogin from '../FacebookLogin';
import { useOtpGenerationFailed, useActionChange } from './helpers';
import { loginUser } from '../../actions/authentication';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/signuphome.css';
import TermsAndPrivacyPolicy from './Terms-and-privacy-policy';

const initialState = {
  isDisplayError: false,
  value: '',
  countryCode: '',
  mobileNumber: '',
  clickedRegister: false,
  errorMessage: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'OTP_GENERATION_FAILED':
      return {
        ...state,
        errorMessage: action.payload,
        clickedRegister: false,
      };
    case 'SUBMIT_LOGIN_PROCESS':
      return {
        ...state,
        clickedRegister: true,
      };
    case 'SUBMIT_LOCAL_ERROR':
      return {
        ...state,
        isDisplayError: true,
      };
    case 'CHANGE_MOBILE_INPUT': {
      const { countryCode, inputNumber } = action.payload;
      return {
        ...state,
        countryCode,
        mobileNumber: inputNumber,
        value: inputNumber,
        isDisplayError: false,
        errorMessage: '',
      };
    }
    default:
      return state;
  }
}

const SignUpHomeComponent = () => {
  const [state, redDispatch] = useReducer(reducer, initialState);
  const dispatch = useDispatch();

  useOtpGenerationFailed(redDispatch);
  useActionChange();

  const {
    errorMessage,
    isDisplayError,
    countryCode,
    mobileNumber,
    clickedRegister,
    value,
  } = state;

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
      mobile_no: mobileNumber,
    };
    dispatch(loginUser(communicationData));
    redDispatch({
      type: 'SUBMIT_LOGIN_PROCESS',
    });
    Mixpanel.track('WebNewSignUpLogin', {
      action: 'mobile_get_started',
      screen: 'homepage',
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

  // preference to mobile number not filled
  const elseMessage = errorMessage.length > 0 ? errorMessage : '';
  const errorMessageToShow = isDisplayError
    ? 'Mobile number empty'
    : elseMessage;

  return (
    <div className="signup-form fade-in four">
      <div className="header-sec-top">
        <p className="header-text-white">Get Started - Its Free</p>
      </div>
      <div className="user-signup-deatils">
        <p className="enter-mob-text">Enter your Mobile No.</p>
        <form onSubmit={submitLogin}>
          <div
            className="input-container"
            style={{ border: 'none', marginBottom: '12px' }}
          >
            <IntlTelInput
              onPhoneNumberChange={changeInputHandler}
              defaultValue={value}
              errorMessage={errorMessageToShow}
            />
          </div>
          <div className="btn-sbt">
            <div>
              {clickedRegister ? (
                <button type="button" className="buttonload">
                  <i className="fa fa-refresh fa-spin" /> &nbsp; Loading
                </button>
              ) : (
                <button type="submit" className="get-btn">
                  Get Started
                </button>
              )}
            </div>
          </div>
          <TermsAndPrivacyPolicy />
          <img
            src="https://media.curofy.com/f64cceffadcaedf4c376b05bd9e47076.jpg"
            style={{ width: '100%' }}
            className="or-text-image"
            alt="OR sign for App store links at Curofy"
          />
        </form>
        <div style={{ marginTop: '10px' }}>
          <FacebookLogin />
        </div>
      </div>
    </div>
  );
};

export default SignUpHomeComponent;
