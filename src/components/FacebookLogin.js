import React from 'react';
import { useDispatch } from 'react-redux';
import { loginViaFacebook } from '../actions/authentication';
import { Mixpanel } from '../mixpanel';
import '../componentcss/facebooklogin.css';

const FacebookLogin = ({ loginText = 'Login with Facebook' }) => {
  const dispatch = useDispatch();

  function loginViaFacebookHandler(response) {
    if (response.status === 'connected') {
      Mixpanel.track('WebNewSignUpLogin', {
        action: 'facebook_login_successful',
      });
      dispatch(loginViaFacebook(response.authResponse.accessToken));
    }
  }

  function handleButtonClick() {
    if (typeof window === 'undefined' || typeof window.FB === 'undefined') {
      return;
    }
    window.FB.login(
      response => {
        loginViaFacebookHandler(response);
      },
      { scope: 'email' }
    );
  }

  return (
    <div className="fb-login-custom" role="button" onClick={handleButtonClick}>
      {loginText}
    </div>
  );
};

export default FacebookLogin;
