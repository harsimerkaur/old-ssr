import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import SidebarLinks from './SidebarLinks';
import { loggedInLinks, notLoggedInLinks, otherLinks } from './links';
import { moveUserProfileDown } from '../../helpers/helperFunctions';
import '../../stylesheets/usersideprofile.scss';

const UserProfile = () => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const { location } = useSelector(store => store.router);
  const mainLinks = OtpVerified ? loggedInLinks : notLoggedInLinks;

  useEffect(() => {
    moveUserProfileDown();
  }, [location.pathname]);

  return (
    <aside
      className="user-profile-div col-xs-12 col-sm-3 col-md-3 col-lg-3 visible-lg nopadding"
      style={{ transform: 'translate(0, 59px)' }}
    >
      <SidebarLinks title="Main" allLinks={mainLinks} alignment="column" />
      {/* <SidebarLinks title="Others" allLinks={otherLinks} alignment="column" /> */}
    </aside>
  );
};

export default UserProfile;
