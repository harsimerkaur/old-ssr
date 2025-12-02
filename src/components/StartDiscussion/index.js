import React, { Fragment } from 'react';
import { useSelector } from 'react-redux';
import Loadable from 'react-loadable';
import { useIsMobile } from '../../actions/VerifyMobileAction';
// only needed for web and some elements of mobile route, need to be fixed
import '../../componentcss/startdiscussion.css';

const StartDiscussionWeb = Loadable({
  loader: () =>
    import(/* webpackChunkName: "startdiscweb" */ './StartDiscussionWeb'),
  loading: () => <div className="start-discussion-web-placeholder" />,
  modules: ['./StartDiscussionWeb'],
  webpack: () => [require.resolveWeak('./StartDiscussionWeb')],
});

const StartDiscussionMobile = Loadable({
  loader: () =>
    import(/* webpackChunkName: "startdiscmobile" */ './StartDiscussionMobile'),
  loading: () => <div className="start-discussion-mobile-placeholder" />,
  modules: ['./StartDiscussionMobile'],
  webpack: () => [require.resolveWeak('./StartDiscussionMobile')],
});

const StartDiscussion = ({
  startCaseTitle = 'Share a case for discussion…',
}) => {
  const isMobileViewport = useIsMobile();
  const { profile, OtpVerified } = useSelector(
    store => store.authenticationReducer
  );

  if (OtpVerified === false) {
    return null;
  }
  return (
    <Fragment>
      {isMobileViewport ? (
        <StartDiscussionMobile
          profile={profile}
          startCaseTitle={startCaseTitle}
        />
      ) : (
        <StartDiscussionWeb profile={profile} startCaseTitle={startCaseTitle} />
      )}
    </Fragment>
  );
};

export default StartDiscussion;
