import React, { useState, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { CSSTransition } from 'react-transition-group';
import CrossIcon from './CrossIcon';
import FacebookLogin from './FacebookLogin';
import { setRedirectUrl } from '../actions/authentication';
import { useIsMobile } from '../actions/VerifyMobileAction';
import { getColor } from '../styled/variables';
import { Mixpanel } from '../mixpanel';

const Wrapper = styled.div`
  position: fixed;
  bottom: 0;
  z-index: 3;
  left: 0;
  right: 0;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  padding: 8px 16px 12px;
  box-shadow: 0 -2px 4px 0 rgba(0, 0, 0, 0.1);
  &.alert-appear {
    transform: translateY(100%);
  }
  &.alert-appear-done {
    transform: translateY(0);
    transition: transform 300ms;
  }
  &.alert-exit {
    transform: translateY(0);
  }
  &.alert-exit-active {
    transform: translateY(100%);
    transition: transform 300ms;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
`;

const HeaderText = styled.p`
  margin: 0;
  color: ${({ theme }) => getColor(theme).text.primary};
  font-weight: 600;
`;

const Cross = styled(CrossIcon)`
  height: 16px;
  width: 16px;
  line {
    stroke-width: 4px;
    stroke-linecap: round;
  }
`;

const BottomText = styled.p`
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const LoginLink = styled(Link)`
  margin-bottom: 8px;
  height: 40px;
  width: 100%;
  background-color: ${({ theme }) => getColor(theme).base};
  color: ${({ theme }) => getColor(theme).background.paper};
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 4px;
  font-size: 1.1rem;
`;

const LoginBanner = () => {
  const [showLoginBanner, setShowLoginBanner] = useState(true);
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const { location } = useSelector(store => store.router);
  const dispatch = useDispatch();
  const isMobileViewport = useIsMobile();

  function linkClick() {
    Mixpanel.track('WebNewSignUpLogin', { action: 'curofy_login_click' });
    dispatch(setRedirectUrl(location.pathname));
  }

  function closeBanner() {
    setShowLoginBanner(false);
  }

  if (OtpVerified || isMobileViewport === false) {
    return null;
  }

  const timeout = {
    appear: 1500,
    enter: 300,
    exit: 200,
  };

  return (
    <CSSTransition
      classNames="alert"
      appear
      in={showLoginBanner}
      timeout={timeout}
      unmountOnExit
    >
      <Wrapper>
        <Fragment>
          <Header>
            <HeaderText>New to Curofy</HeaderText>
            <Cross onClick={closeBanner} />
          </Header>
          <BottomText>
            Join now to know why Doctors are using Curofy.
          </BottomText>
          <LoginLink to="/login" onClick={linkClick}>
            Login with Curofy
          </LoginLink>
          <FacebookLogin />
        </Fragment>
      </Wrapper>
    </CSSTransition>
  );
};

export default LoginBanner;
