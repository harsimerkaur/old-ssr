import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import { Link } from 'react-router-dom';
import NotificationCounter from '../Header/NotificationCounter';
import { redirectUser, backButtonHandler } from '../../actions/authentication';
import '../../stylesheets/headermobilenav.scss';

const HeaderMobileWithNav = () => {
  const { isBackButtonClicked, OtpVerified } = useSelector(
    store => store.authenticationReducer
  );
  const dispatch = useDispatch();
  const feedRoute = OtpVerified ? '/home' : '/';

  function handleBackButtonClick() {
    dispatch(backButtonHandler());
  }

  function handleNotificationClick() {
    dispatch(push('/notification'));
  }

  function goToLoginPage() {
    dispatch(redirectUser());
  }

  return (
    <div className="go-back-tab-top">
      <div className="header-mobile-nav-left-side">
        <span
          role="button"
          onClick={handleBackButtonClick}
          className={
            isBackButtonClicked
              ? 'arrow-left'
              : `arrow-left ${OtpVerified ? 'blinking-blinking' : ''}`
          }
        />
        <Link to={feedRoute}>
          <img
            src="https://media.curofy.com/ic_logo_cross_landscape_primary_negative.svg"
            alt="Roundglass Curofy Transparent Logo"
            className="curofy-logo-goback"
          />
        </Link>
      </div>
      {OtpVerified ? (
        <NotificationCounter onClick={handleNotificationClick} />
      ) : (
        <div
          role="button"
          className="curofy-login-go-back blinking-blinking"
          onClick={goToLoginPage}
        >
          <p>Login</p>
        </div>
      )}
    </div>
  );
};

export default HeaderMobileWithNav;
