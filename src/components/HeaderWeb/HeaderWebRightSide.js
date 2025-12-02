import React from 'react';
import { useSelector } from 'react-redux';
import Loadable from 'react-loadable';

const HeaderWebRightSideLoggedIn = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "headerwebrightlogin" */ './HeaderWebRightSideLoggedIn'
    ),
  loading: () => null,
  modules: ['./HeaderWebRightSideLoggedIn'],
  webpack: () => [require.resolveWeak('./HeaderWebRightSideLoggedIn')],
});

const HeaderWebRightSideNotLoggedIn = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "headerwebrightnotlogin" */ './HeaderWebRightSideNotLoggedIn'
    ),
  loading: () => null,
  modules: ['./HeaderWebRightSideNotLoggedIn'],
  webpack: () => [require.resolveWeak('./HeaderWebRightSideNotLoggedIn')],
});

const HeaderWebRightSide = () => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);

  if (OtpVerified) {
    return <HeaderWebRightSideLoggedIn />;
  }

  return <HeaderWebRightSideNotLoggedIn />;
};

export default HeaderWebRightSide;
