import React, { useReducer, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import IntlTelInput from '../IntlTelInput';
import BackgroundButton from '../basics/BackgroundButton';
import { loginUser } from '../../actions/authentication';
import { getColor } from '../../styled/variables';
import { Mixpanel } from '../../mixpanel';
import OTPNew from '../Onboarding/OTPNew';
import '../../componentcss/signupnew.css';

const LoginForm = styled(IntlTelInput)`
  margin-bottom: 24px;
`;

const Button = styled(BackgroundButton)`
  border-radius: 4px;
  width: 100%;
  font-size: 16px;
  font-weight: bold;
  padding: 14px 0;
  margin-bottom: 16px;
`;

const OTPText = styled.p`
  font-size: 14px;
  color: ${({ theme }) => getColor(theme).text.primary};
  text-align: center;
  span {
    font-weight: 600;
    color: #ffb258;
  }
`;

function getInitialState(phno) {
  return {
    countryCode: null,
    mobileNo: typeof phno === 'undefined' ? null : phno,
    displayError: false,
    value: typeof phno === 'undefined' ? '' : phno,
    clickedRegister: false,
    errorMessage: '',
    showOTPForm: false,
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
    case 'SHOW_OTP_FORM':
      return {
        ...state,
        showOTPForm: true,
      };
    default:
      return state;
  }
}

const QuizLogin = () => {
  const { quizId } = useSelector(store => store.quizReducer);

  const { actionType: authActionType } = useSelector(
    store => store.authenticationReducer
  );
  const { phno } = useSelector(store => store.authenticationReducer);
  const [state, redDispatch] = useReducer(reducer, getInitialState(phno));
  const dispatch = useDispatch();
  const {
    errorMessage,
    displayError,
    clickedRegister,
    value,
    countryCode,
    mobileNo,
    showOTPForm,
  } = state;

  useEffect(() => {
    Mixpanel.track('WebQuiz', {
      action: 'result_popup_without_login_shown',
      quiz_id: quizId,
    });
  }, []);

  useEffect(() => {
    if (authActionType === 'SHOW_QUIZ_OTP_FORM') {
      redDispatch({
        type: 'SHOW_OTP_FORM',
      });
    }
  }, [authActionType]);

  function submitLogin(event) {
    event.preventDefault();
    if (clickedRegister) {
      return;
    }
    // Check OTP length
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
    Mixpanel.track('WebQuiz', {
      action: 'result_popup_without_login_click',
      quiz_id: quizId,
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
  const errorMessageToShow = displayError ? 'Mobile number empty' : elseMessage;

  function getLoginFormJSX() {
    return (
      <form onSubmit={submitLogin}>
        <LoginForm
          onPhoneNumberChange={changeInputHandler}
          defaultValue={phno || ''}
          errorMessage={errorMessageToShow}
        />
        <Button type="submit">Show Results</Button>
        <OTPText>
          You will received an <span>OTP (One time password)</span>
          on your mobile phone
        </OTPText>
      </form>
    );
  }

  if (!showOTPForm) {
    return getLoginFormJSX();
  }
  return <OTPNew />;
};

export default QuizLogin;
