import React, { Fragment, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { oneTapLogin } from '../../actions/authentication';
import { addtoHome, hideAddtoHome } from '../../actions/extras';
import '../../componentcss/userprofilefull.css';
import { getGoogleClientId } from '../../helpers/helperFunctions';
import { useScript } from './helpers';
import { Mixpanel } from '../../mixpanel';

const OneTapSignIn = () => {
  const script = useScript('https://accounts.google.com/gsi/client');
  const dispatch = useDispatch();
  const scriptFlag = '__googleOneTapScript__';
  const handleCredentialResponse = response => {
    Mixpanel.track('WebNewSignUpLogin', {
      action: 'click',
      source: 'oneTapLogin',
    });
    if (response.credential) {
      dispatch(oneTapLogin({ id_token: response.credential }));
    }
  };
  useEffect(() => {
    const googleAccountsId = (((window || {}).google || {}).accounts || {}).id;
    if (googleAccountsId && script === 'ready') {
      window.google.accounts.id.initialize({
        client_id: getGoogleClientId(),
        callback: data => handleCredentialResponse(data),
        state_cookie_domain: 'https://curofy.com',
      });
      window[scriptFlag] = true;
    }
    if (window[scriptFlag] && script === 'ready') {
      dispatch(hideAddtoHome());
      window.google.accounts.id.prompt(notification => {
        // Check if google prompt is closed.
        if (notification.isSkippedMoment()) {
          // Show Add to home popup when one tap prompt is closed.
          dispatch(addtoHome());
        }
      });
    }
  }, [script]);

  return <Fragment></Fragment>;
};

export default OneTapSignIn;
