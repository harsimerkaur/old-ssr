import React, { useState, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import Loadable from 'react-loadable';
import styled from 'styled-components';
import PencilIcon from '../icons/PencilIcon';
import { toggleStartDiscussion } from '../../actions/extras';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { getColor } from '../../styled/variables';

const LoginPopup = Loadable({
  loader: () =>
    import(/* webpackChunkName: "loginpopup" */ '../Onboarding/LoginPopup'),
  loading: () => null,
  modules: ['../Onboarding/LoginPopup'],
  webpack: () => [require.resolveWeak('../Onboarding/LoginPopup')],
});

const FabWrapper = styled(Link)`
  position: fixed;
  z-index: 10;
  bottom: 16px;
  right: 16px;
  color: ;
  background-color: ${({ theme }) => getColor(theme).base};
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  $dimensions: 48px;
  width: 48px;
  height: 48px;
  box-shadow: 0 2px 2px 0 rgba(0, 0, 0, 0.14),
    0 3px 1px -2px rgba(0, 0, 0, 0.12), 0 1px 5px 0 rgba(0, 0, 0, 0.2);
  border-radius: 100%;
  svg {
    height: 45%;
    width: 45%;
    fill: ${({ theme }) => getColor(theme).background.paper};
  }
`;

const StartDiscussionFab = () => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const [loginPopupTitle, setLoginPopupTitle] = useState('');
  const dispatch = useDispatch();
  const isMobileViewport = useIsMobile();

  function togglePopup(flag) {
    setLoginPopupTitle(flag.toLowerCase());
  }

  /*
    fab button may have a different functionality based on same cases, preventDefault will stop the app from routing to
    given link /postscreen
  */
  function clickedFabButton(e) {
    if (OtpVerified) {
      if (!isMobileViewport) {
        e.preventDefault();
        dispatch(toggleStartDiscussion(true));
      }
    } else {
      e.preventDefault();
      togglePopup('start a case discussion');
    }
  }

  return (
    <Fragment>
      <FabWrapper to="/postscreen" onClick={clickedFabButton}>
        <PencilIcon />
      </FabWrapper>
      {!OtpVerified && loginPopupTitle !== '' && (
        <LoginPopup
          action={loginPopupTitle}
          togglePopup={() => togglePopup('')}
        />
      )}
    </Fragment>
  );
};

export default StartDiscussionFab;
