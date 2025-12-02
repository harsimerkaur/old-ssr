import React from 'react';
import { useSelector } from 'react-redux';
import Loadable from 'react-loadable';

const HeaderFilterLoggedIn = Loadable({
  loader: () =>
    import(/* webpackChunkName: "filterlogin" */ './HeaderFilterLoggedIn'),
  loading: () => null,
  modules: ['./HeaderFilterLoggedIn'],
  webpack: () => [require.resolveWeak('./HeaderFilterLoggedIn')],
});

const HeaderFilterNotLoggedIn = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "filternotlogin" */ './HeaderFilterNotLoggedIn'
    ),
  loading: () => null,
  modules: ['./HeaderFilterNotLoggedIn'],
  webpack: () => [require.resolveWeak('./HeaderFilterNotLoggedIn')],
});

const HeaderFilter = props => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  if (OtpVerified) {
    return <HeaderFilterLoggedIn {...props} />;
  }
  return <HeaderFilterNotLoggedIn />;
};

export default HeaderFilter;
