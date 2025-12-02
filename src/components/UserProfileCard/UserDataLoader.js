import React, { Fragment } from 'react';
import Loadable from 'react-loadable';
import UserProfileHelmet from './UserProfileHelmet';
import UserProfileFull from '../UserProfileFull';
import UserProfileFAQ from './UserProfileFAQ';
import { capitalizeWord } from '../../helpers/helperFunctions';
import { useIsMobile } from '../../actions/VerifyMobileAction';

const BookAppointment = Loadable({
  loader: () =>
    import(/* webpackChunkName: "bookappointment" */ '../BookAppointment'),
  loading: () => null,
  modules: ['../BookAppointment'],
  webpack: () => [require.resolveWeak('../BookAppointment')],
});

const UserDataLoader = ({ userDetails }) => {
  const isMobileViewport = useIsMobile();
  const webProfile = {
    ...userDetails,
    user: {
      ...userDetails.user,
      user_title: capitalizeWord(userDetails.user.user_title),
    },
  };
  const {
    display_name: doctorsDisplayName,
    user: doctorInstance,
    cross_tab_shown: crossTabShown = false,
    user_web_full_url: userWebFullUrl,
  } = webProfile;
  return (
    <Fragment>
      <UserProfileHelmet
        doctorInstance={doctorInstance}
        doctorsDisplayName={doctorsDisplayName}
        userWebFullUrl={userWebFullUrl}
      />
      <UserProfileFull profile={webProfile} />
      <UserProfileFAQ profile={webProfile} />
      {isMobileViewport && (
        <BookAppointment
          doctorsName={doctorsDisplayName}
          doctorsUsername={doctorInstance.username}
          hasAccess={crossTabShown}
          showMobile={isMobileViewport}
        />
      )}
    </Fragment>
  );
};

export default UserDataLoader;
