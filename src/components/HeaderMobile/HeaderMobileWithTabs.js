import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Loadable from 'react-loadable';
import HeaderFilter from '../HeaderFilter';
import SideMenu from '../UserProfile/SideMenu';
import SidebarLinks from '../UserProfile/SidebarLinks';
import { notLoggedInLinks, otherLinks } from '../UserProfile/links';

const MeScreen = Loadable({
  loader: () => import(/* webpackChunkName: "mescreen" */ '../MeScreen'),
  loading: () => null,
  modules: ['../MeScreen'],
  webpack: () => [require.resolveWeak('../MeScreen')],
});

const HeaderMobileWithTabsLoggedIn = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "headermobiletabslogin" */ './HeaderMobileWithTabsLoggedIn'
    ),
  loading: () => null,
  modules: ['./HeaderMobileWithTabsLoggedIn'],
  webpack: () => [require.resolveWeak('./HeaderMobileWithTabsLoggedIn')],
});

const HeaderMobileWithTabs = ({ renderSearchOnHeader }) => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  return (
    <div className="header-mobile-tabs">
      <div className="header-mobile-tabs-upper" data-scrolling={1}>
        <SideMenu>
          {!OtpVerified && (
            <Link to="/" className="curofy-logo-side-menu">
              <img
                src="https://media.curofy.com/ic_logo_cross_landscape_positive.svg"
                alt="Curofy Logo Header"
              />
            </Link>
          )}
          {OtpVerified ? (
            <MeScreen />
          ) : (
            <SidebarLinks
              title="Main"
              allLinks={notLoggedInLinks}
              alignment="column"
            />
          )}
          <SidebarLinks
            title="Others"
            allLinks={otherLinks}
            alignment={OtpVerified ? 'row' : 'column'}
          />
        </SideMenu>
        {renderSearchOnHeader ? (
          <HeaderFilter plateformCheck="mobile" />
        ) : (
          <img
            alt="Curofy Logo Header"
            className="curofy-logo"
            src="https://media.curofy.com/ic_logo_cross_landscape_positive.svg"
          />
        )}
        {!OtpVerified && (
          <Link
            to="/login"
            className="header-mobile-not-loggedin-user blinking-blinking"
          >
            <img
              src="https://static.curofy.com/web/images/profile.jpg"
              alt="Login Signup"
            />
          </Link>
        )}
      </div>
      {OtpVerified && <HeaderMobileWithTabsLoggedIn />}
    </div>
  );
};

export default HeaderMobileWithTabs;
