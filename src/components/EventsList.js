import React, { Fragment } from 'react';
import { useSelector } from 'react-redux';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import EventsCard from './EventsCard';
import { useIsMobile } from '../actions/VerifyMobileAction';
// import withAppHeader from './AppHeaderHoc';

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ './Feedback'),
  loading: () => null,
  modules: ['./Feedback'],
  webpack: () => [require.resolveWeak('./Feedback')],
});

// const EventsHeader = withAppHeader(
//   'app-header-text',
//   'Events',
//   EventStore,
//   ActionConstants.FETCH_EVENTS
// );
// EventsHeader.displayName = 'EventsHeader';

const TITLE = `Medical Conferences & CME | Curofy Education`;
const DESCRIPTION = `
Curofy has been developing and presenting (CME) continuing medical education programs and Medical Conferences on the basis of need and specialty in different cities in India.
`;

const EventsList = () => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const isMobileViewport = useIsMobile();

  return (
    <Fragment>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content="https://curofy.com/medical-events" />
      </Helmet>
      {/* {isMobileViewport && <EventsHeader />} */}
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        <EventsCard />
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {OtpVerified && !isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default EventsList;
