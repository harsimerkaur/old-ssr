import React, { useReducer, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { useIsMounted } from './helpers';
import {
  loginUser,
  verifyOTP,
  clearAuthAction,
} from '../../actions/authentication';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/otpnew.css';

const initialState = {
  value: '',
  invalidOtp: false,
  resendOtp: false,
  clicked: false,
  errorMessage: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'INVALID_OTP':
      return {
        ...state,
        clicked: false,
        errorMessage: action.payload,
      };
    case 'OTP_CHANGE':
      return {
        ...state,
        value: action.payload,
        invalidOtp: false,
        resendOtp: false,
        errorMessage: '',
      };
    case 'SUBMIT_OTP_START':
      return {
        ...state,
        clicked: true,
      };
    case 'SUBMIT_INVALID_OTP':
      return {
        ...state,
        clicked: false,
        invalidOtp: true,
      };
    case 'RESEND_START_OTP':
      return {
        ...state,
        resendOtp: true,
        invalidOtp: false,
      };
    case 'RESEND_INVALID_OTP':
      return {
        ...state,
        display_error: true,
        clicked: false,
      };
    default:
      return state;
  }
}

const OTPNew = () => {
  const [state, redDispatch] = useReducer(reducer, initialState);
  const {
    CountryCode: countryCode,
    MobileNo: mobileNumber,
    actionType,
    errorMessage: reduxError,
  } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();

  const { value, resendOtp, invalidOtp, clicked, errorMessage } = state;

  useIsMounted();

  useEffect(() => {
    if (actionType === 'OTP/INVALID') {
      redDispatch({
        type: 'INVALID_OTP',
        payload: reduxError,
      });
      dispatch(clearAuthAction());
    }
  }, [actionType]);

  function handleChange(event) {
    redDispatch({
      type: 'OTP_CHANGE',
      payload: event.target.value,
    });
  }

  function resendOTP(event) {
    event.preventDefault();
    if (mobileNumber) {
      dispatch(
        loginUser({
          country_code: countryCode,
          mobile_no: mobileNumber,
        })
      );
      redDispatch({
        type: 'RESEND_START_OTP',
      });
    } else {
      redDispatch({
        type: 'RESEND_INVALID_OTP',
      });
    }
  }

  function submitOTP(event) {
    event.preventDefault();
    if (clicked === false) {
      if (value && value.length === 4) {
        redDispatch({
          type: 'SUBMIT_OTP_START',
        });
        dispatch(
          verifyOTP({
            otp: value,
            mobile_no: mobileNumber,
            country_code: countryCode,
          })
        );
        Mixpanel.track('WebNewSignUpLogin', { action: 'otp_login_click' });
      } else {
        redDispatch({
          type: 'SUBMIT_INVALID_OTP',
        });
      }
    }
  }

  return (
    <div className="Fake-container-new">
      <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 nopadding">
        <div className="user-reg-details-section clearfix">
          <div className="left_arrow visible-xs">
            <Link to="/login">
              <i className="fa fa-arrow-left" />
            </Link>
          </div>
          <div className="header-margin">
            <h1 className="header-text-top-otp">Enter OTP</h1>
          </div>
          <div className="mob-no-check" style={{ marginTop: '4px' }}>
            <p className="mob-check-text">
              You will receive an&nbsp;
              <span style={{ fontWeight: '600' }}>OTP (One time password)</span>
              &nbsp;on your mobile phone
              <span style={{ color: '#ff9722', fontWeight: '600' }}>
                {countryCode} {mobileNumber}
              </span>
            </p>
          </div>
          <div className="login-new">
            <form onSubmit={submitOTP}>
              <div className="otp-fill">
                <input
                  type="text"
                  maxLength="4"
                  placeholder="Enter OTP"
                  value={value}
                  onChange={handleChange}
                  autoComplete="off"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={resendOTP}
                  className="resend_otp"
                >
                  Resend
                </button>
              </div>
              {resendOtp && (
                <p
                  style={{
                    color: '#009b86',
                    marginTop: '10px',
                    textAlign: 'left',
                    fontSize: '12px',
                  }}
                >
                  OTP is sent again to your Mobile no {mobileNumber}
                </p>
              )}
              {invalidOtp && (
                <p
                  style={{
                    color: 'red',
                    marginTop: '10px',
                    fontSize: '12px',
                  }}
                >
                  Please Enter 4 digit OTP you received
                </p>
              )}
              {errorMessage && (
                <p
                  style={{
                    color: 'red',
                    marginTop: '10px',
                    fontSize: '12px',
                  }}
                >
                  {errorMessage}
                </p>
              )}
              <div>
                {clicked ? (
                  <button type="button" className="buttonload margin_top_20">
                    <i className="fa fa-refresh fa-spin" />
                    &nbsp; Loading
                  </button>
                ) : (
                  <button
                    type="button"
                    className="margin_top_20 get-btn"
                    onClick={submitOTP}
                  >
                    Verify
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTPNew;
