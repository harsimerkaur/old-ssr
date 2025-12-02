import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useSelector, useDispatch } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import ReactGA from 'react-ga';
import Routes from './routes';
import {
  setSessionId,
  setUsername,
  setAuthValues,
  setRgFeed,
  autoLogin,
  alreadyLoggedInUserWork,
  hashParamWork,
} from './actions/authentication';
import { addtoHome } from './actions/extras';
import './componentcss/bootstrap.css';
import './stylesheets/all.scss';

const sendQuery = {};
const ReduxApp = ({ userAgent }) => {
  const theme = {
    name: 'light',
    userAgent,
  };
  const { profile, OtpVerified } = useSelector(
    store => store.authenticationReducer
  );
  const { location } = useSelector(store => store.router);
  const dispatch = useDispatch();

  function autoLoginWork() {
    dispatch(setSessionId(null));
    dispatch(setUsername(null));
    const {
      redirect_token: redirectToken,
      activation_token: activationToken,
    } = sendQuery;
    if (
      typeof redirectToken !== 'undefined' &&
      typeof activationToken !== 'undefined'
    ) {
      dispatch(autoLogin(sendQuery));
    }
  }

  function specialtyWork() {
    // if (AuthStore.getData('specialty')) {
    //   setPreSpecialty({ specialty: AuthStore.getData('specialty') });
    // }
  }

  function queryParamWork() {
    const { search: queryParameter } = location;
    if (queryParameter) {
      const query = queryParameter
        .slice(1)
        .split('#')[0]
        .split('&');
      for (let i = 0; i < query.length; i += 1) {
        const [index0, index1] = query[i].split('=');
        sendQuery[index0] = index1;
        if (index0 === 'session_id') {
          dispatch(setSessionId(index1));
        }
        if (index0 === 'username') {
          dispatch(setUsername(index1));
        }
        dispatch(setAuthValues(index0, index1));
      }
      sendQuery.redirect_url = location.pathname.includes('/login')
        ? '/home'
        : location.pathname;
      autoLoginWork();
      specialtyWork();
    }
  }

  function rgFeedWork() {
    if (typeof document.rg_feed === 'undefined') {
      dispatch(setRgFeed(false));
    } else {
      dispatch(setRgFeed(true));
    }
  }

  function loggedInUserWork() {
    if (OtpVerified) {
      ReactGA.event({
        category: 'User',
        action: 'LoggedIn',
        label: location.pathname + location.search,
      });
      ReactGA.event({
        category: 'Specialty',
        action: profile.user.specialty,
      });
      dispatch(alreadyLoggedInUserWork(false));
    }
  }

  function addToHomeWork() {
    window.addEventListener('beforeinstallprompt', e => {
      // Prevent Chrome 67 and earlier from automatically showing the prompt
      // e.preventDefault();
      // Stash the event so it can be triggered later.
      document.deferredPrompt = e;
      dispatch(addtoHome());
    });
  }

  useEffect(() => {
    ReactGA.initialize('UA-52147332-1');
    if (window && window.location && window.location.hash) {
      dispatch(hashParamWork(window.location.hash));
    }
    queryParamWork();
    rgFeedWork();
    loggedInUserWork();
    addToHomeWork();
  }, []);

  useEffect(() => {
    ReactGA.pageview(location.pathname + location.search);
  }, [location.pathname]);

  const CURRENT_URL = `https://curofy.com/${location.pathname}`;

  return (
    <ThemeProvider theme={theme}>
      <Helmet>
        <title>Curofy - Diagnose and cure faster</title>
        <meta property="og:title" content="Curofy - Diagnose and cure faster" />
        <meta
          name="description"
          content="Curofy helps Doctors to Diagnose better, and Cure faster. Over 470,000 doctors are actively discussing real life cases every day on Curofy. Get latest medical updates, medical news, and browse medical jobs."
        />
        <meta
          property="og:description"
          content="Curofy helps Doctors to Diagnose better, and Cure faster. Over 470,000 doctors are actively discussing real life cases every day on Curofy. Get latest medical updates, medical news, and browse medical jobs."
        />
        <meta
          property="og:image"
          content="https://media.curofy.com/448aacc1e384a489074ba812693a762e.jpg"
        />
        <meta property="og:url" content={CURRENT_URL} />
      </Helmet>
      <Routes />
    </ThemeProvider>
  );
};

export default ReduxApp;
