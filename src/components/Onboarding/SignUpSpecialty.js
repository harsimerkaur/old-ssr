import React, { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { push } from 'connected-react-router';
import styled, { css } from 'styled-components';
import BackArrow from '../icons/BackArrow';
import DoctorSpecialtyDropdown from './DoctorSpecialtyDropdown';
import CurofyFriends from '../CurofyFriends';
import {
  loginUser,
  verifyOTP,
  clearAuthAction,
} from '../../actions/authentication';
import { getColor, getInvertedTheme } from '../../styled/variables';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/signupspecialty.css';

const Wrapper = styled.div`
  padding: 30px;
`;

const BackLink = styled(Link)`
  display: block;
  margin-bottom: 16px;
  path {
    fill: ${({ theme }) => getColor(theme).text.primary};
  }
`;

const HeaderWrapper = styled.div`
  margin-bottom: 20px;
`;

const HeaderText = styled.h1`
  font-size: 22px;
  font-weight: bold;
  text-align: left;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin: 0 0 4px;
`;

const HeaderSubText = styled.div`
  margin: 0;
  font-size: 14px;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const Form = styled.form`
  margin-bottom: 20px;
`;

const ReceiveOtp = styled.p`
  font-size: 14px;
  margin-bottom: 24px;
`;

const OTPGuideline = styled.span`
  font-weight: 600;
  color: #ff9635;
`;

const MobileGuideline = styled.span`
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).base};
`;

const OTPFiller = styled.div`
  width: 100%;
  display: flex;
  border: solid 1px #ebebeb;
  justify-content: space-between;
  overflow: hidden;
  height: 48px;
  border-radius: 2px;
  padding: 0 10px;
  margin-bottom: 12px;
`;

const OTPInput = styled.input`
  border: 0;
  font-size: 16px;
  text-align: left;
  color: ${({ theme }) => getColor(theme).text.secondary};
  outline: none;
  flex: 1;
`;

const ResendButton = styled.button`
  font-size: 14px;
  font-weight: 600;
  outline: none;
  border: 0;
  color: ${({ theme }) => getColor(theme).base};
  width: 20%;
  text-align: right;
  background-color: inherit;
`;

const GuidelineText = styled.p`
  font-size: 12px;
  color: ${({ theme }) => getColor(theme).base};
  margin-bottom: 10px;
`;

const ErrorText = styled.p`
  font-size: 12px;
  color: red;
  margin-bottom: 12px;
`;

const sharedButtonStyle = css`
  background-color: ${({ theme }) => getColor(theme).base};
  color: ${({ theme }) => getColor(theme).background.paper};
  border: 0;
  border-radius: 2px;
  font-size: 16px;
  font-weight: 600;
  width: 100%;
  padding: 16px 0;
  text-align: center;
  margin-bottom: 16px;
`;

const DisabledButton = styled.button`
  ${sharedButtonStyle};
  i {
    margin-right: 8px;
  }
`;

const SubmitButton = styled.button`
  ${sharedButtonStyle};
`;

const TCText = styled.p`
  font-size: 12px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  color: ${({ theme }) => getInvertedTheme(theme).text.secondary};
  span {
    color: ${({ theme }) => getColor(theme).base};
  }
`;

const SignUpSpecialty = () => {
  const {
    doctorType,
    specialtyType,
    flagSignUp,
    MobileNo,
    CountryCode,
    facebookSignUp,
    actionType,
    errorMessage: errorOtp,
  } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();

  const isMobileViewport = useIsMobile();

  const [drType, setDrType] = useState(true);
  const [selectSpecialty, setSelectSpecialty] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [resendOtp, setResendOtp] = useState(false);
  const [invalidOtp, setInvalidOtp] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const isMounted = useRef(null);

  useEffect(() => {
    if (isMounted.current) {
      setDrType(doctorType !== null);
    }
  }, [doctorType]);

  useEffect(() => {
    if (isMounted.current) {
      setSelectSpecialty(specialtyType === null);
    }
  }, [specialtyType]);

  useEffect(() => {
    if (flagSignUp !== 1) {
      dispatch(push('/login'));
    } else {
      Mixpanel.track('WebNewSignUpLogin', {
        action: 'specialty_otp_page_open',
      });
    }
    isMounted.current = true;
  }, []);

  useEffect(() => {
    if (actionType === 'OTP/INVALID') {
      setErrorMessage(errorOtp);
      setClicked(false);
      dispatch(clearAuthAction());
    }
  }, [actionType]);

  function otpHandleChange(event) {
    setOtpValue(event.target.value);
    setResendOtp(false);
    setInvalidOtp(false);
    setErrorMessage('');
  }

  function handleResendOTP(event) {
    event.preventDefault();
    if (MobileNo !== null) {
      Mixpanel.track('WebLoginScreen', { action: 'phone_number_next' });
      dispatch(
        loginUser({
          country_code: CountryCode,
          mobile_no: MobileNo,
        })
      );
      setResendOtp(true);
    }
  }

  function submitOTP(event) {
    event.preventDefault();
    event.preventDefault();
    if (clicked === false) {
      if (doctorType !== null) {
        if (specialtyType !== null) {
          if (otpValue !== null && otpValue.length === 4) {
            setClicked(true);
            setInvalidOtp(false);
            setSelectSpecialty(false);
            Mixpanel.track('WebNewSignUpLogin', {
              action: 'register_otp_click',
            });
            const data = {
              otp: otpValue,
              mobile_no: MobileNo,
              country_code: CountryCode,
              signup_params: 1,
            };
            if (facebookSignUp) {
              data.specialty_data = JSON.stringify([doctorType, specialtyType]);
            }
            dispatch(verifyOTP(data));
          } else {
            setClicked(false);
            setInvalidOtp(true);
          }
        } else {
          setClicked(false);
          setSelectSpecialty(true);
        }
      } else {
        setClicked(false);
        setDrType(false);
      }
    }
  }

  return (
    <Wrapper>
      {isMobileViewport && (
        <BackLink to="/login">
          <BackArrow />
        </BackLink>
      )}
      <HeaderWrapper>
        <HeaderText>Welcome Doctor,</HeaderText>
        <HeaderSubText>Enter your specialty</HeaderSubText>
      </HeaderWrapper>

      <Form onSubmit={submitOTP} className="signup-form-new">
        {!drType && <ErrorText>Please Choose your Category</ErrorText>}
        {selectSpecialty && <ErrorText>Please Choose your Specialty</ErrorText>}
        <DoctorSpecialtyDropdown />
        <ReceiveOtp>
          You will receive an{' '}
          <OTPGuideline>OTP (One time password)</OTPGuideline> on your mobile
          phone no{' '}
          <MobileGuideline>
            {CountryCode} {MobileNo}
          </MobileGuideline>
        </ReceiveOtp>
        <OTPFiller>
          <OTPInput
            type="text"
            placeholder="Enter OTP"
            maxLength="4"
            value={otpValue || ''}
            onChange={otpHandleChange}
            autoComplete="off"
          />
          <ResendButton type="button" onClick={handleResendOTP}>
            Resend
          </ResendButton>
        </OTPFiller>
        {resendOtp && (
          <GuidelineText>
            OTP is sent again to your Mobile no {MobileNo}
          </GuidelineText>
        )}
        {invalidOtp && (
          <ErrorText>Please Enter 4 digit OTP you received</ErrorText>
        )}
        {errorMessage.length > 0 && <ErrorText>{errorMessage}</ErrorText>}
        {clicked ? (
          <DisabledButton disabled>
            <i className="fa fa-refresh fa-spin" />
            Uploading...
          </DisabledButton>
        ) : (
          <SubmitButton type="submit">Register</SubmitButton>
        )}
        <CurofyFriends />
      </Form>
      <TCText>
        By registering I accept the{' '}
        <a
          href="https://curofy.com/terms"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Terms &amp; Conditions</span>
        </a>
        and
        <a
          href="https://curofy.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Privacy Policy</span>
        </a>
      </TCText>
    </Wrapper>
  );
};

export default SignUpSpecialty;
