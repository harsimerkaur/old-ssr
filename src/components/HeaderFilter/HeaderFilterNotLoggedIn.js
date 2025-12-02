import React from 'react';
import Loadable from 'react-loadable';
import { useIsMobile } from '../../actions/VerifyMobileAction';

const HeaderFilterNotLoggedInMobile = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "filternotlogmobile" */ './HeaderFilterNotLoggedInMobile'
    ),
  loading: () => null,
  modules: ['./HeaderFilterNotLoggedInMobile'],
  webpack: () => [require.resolveWeak('./HeaderFilterNotLoggedInMobile')],
});

const HeaderFilterNotLoggedInDesktop = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "filternotlogdesktop" */ './HeaderFilterNotLoggedInDesktop'
    ),
  loading: () => null,
  modules: ['./HeaderFilterNotLoggedInDesktop'],
  webpack: () => [require.resolveWeak('./HeaderFilterNotLoggedInDesktop')],
});

const HeaderFilterNotLoggedIn = () => {
  const isMobileViewport = useIsMobile();
  if (isMobileViewport) {
    return <HeaderFilterNotLoggedInMobile />;
  }
  return <HeaderFilterNotLoggedInDesktop />;
};

export default HeaderFilterNotLoggedIn;
