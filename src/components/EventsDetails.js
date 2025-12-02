import React, { useState, useEffect, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import RightMostSideLoading from './RightMostSideLoading';
import NewsLoader from './NewsLoader';
import { getMedicalEvents, registerForEvent } from '../actions/events';
import { useIsMobile } from '../actions/VerifyMobileAction';
import { Mixpanel } from '../mixpanel';
import '../componentcss/eventdetail.css';

const LoginPopup = Loadable({
  loader: () =>
    import(/* webpackChunkName: "loginpopup" */ './Onboarding/LoginPopup'),
  loading: () => null,
  modules: ['./Onboarding/LoginPopup'],
  webpack: () => [require.resolveWeak('./Onboarding/LoginPopup')],
});

const SuggestedCases = Loadable({
  loader: () =>
    import(/* webpackChunkName: "suggestedcases" */ './SuggestedCases'),
  loading: () => <RightMostSideLoading />,
  modules: ['./SuggestedCases'],
  webpack: () => [require.resolveWeak('./SuggestedCases')],
});

const eventNotFound = {
  title: 'This event is closed for registration!',
  description: 'Look at other events in our store.',
  buttonText: 'Explore More',
};

function getRegistrationStatus(event) {
  if (event.registering === undefined || event.registering === false) {
    return event.is_registered ? 'registered' : 'register';
  }
  return 'registering';
}

const EventsDetails = ({ match }) => {
  const { eventsObject, isLoadingDetail } = useSelector(
    store => store.eventReducer
  );
  const eventId = parseInt(match.params.eventId.split('-')[0], 10);
  const event = eventsObject[eventId] || {};
  const dispatch = useDispatch();

  const [loginPopupTitle, setLoginPopupTitle] = useState('');
  const isMobileViewport = useIsMobile();
  const { OtpVerified } = useSelector(store => store.authenticationReducer);

  useEffect(() => {
    dispatch(getMedicalEvents(eventId));
    Mixpanel.track('WebOfflineEvent', {
      action: 'event_details_page',
      event_token_id: eventId,
    });

    if (isMobileViewport) {
      const mainElement = document.querySelector('main');
      if (mainElement !== null) {
        mainElement.style.transform = 'translate(0, 0)';
      }
    }
  }, []);

  // Dynamic padding of text on mobile screens to compensate for jumbotron/ panel below
  useEffect(() => {
    const eventDetailMobile = document.querySelector(
      '.visible-xs .event-details-page'
    );
    const closedEventMobile = document.querySelector('.closed-event-mobile');
    if (eventDetailMobile !== null && closedEventMobile !== null) {
      eventDetailMobile.style.paddingBottom = `${
        closedEventMobile.getBoundingClientRect().height
      }px`;
    }
  });

  function togglePopup(titlePopup) {
    setLoginPopupTitle(titlePopup.toLowerCase());
  }

  function clickedRegister() {
    if (!OtpVerified) {
      togglePopup('register for an event');
      return;
    }
    const {
      registration_type: registrationType,
      registration_url: registrationUrl,
    } = event;
    dispatch(registerForEvent(eventId));
    if (registrationType === 2) {
      window.open(registrationUrl);
    }
    Mixpanel.track('WebOfflineEvent', {
      action: 'event_register',
      event_token_id: eventId,
    });
  }

  function redirectToList() {
    dispatch(push('/medical-events'));
  }

  if (Object.keys(event).length > 0) {
    const registrationStatus = getRegistrationStatus(event);
    const isRegisterDisabled = !(registrationStatus === 'register');

    return (
      <Fragment>
        <Helmet>
          <meta charSet="utf-8" />
          <title>{`${event.name}, ${event.city} | Curofy Events`}</title>
          <meta
            name="description"
            content={`${event.name} hosted by ${event.organizer} is happening on ${event.start_date} at ${event.city}. Register now!`}
          />
          <meta property="og:image" content={event.image} />
          <meta property="og:title" content={event.name} />
          <meta property="og:description" content={event.description} />
          <meta
            property="og:url"
            content={`https://curofy.com/medical-events/${event.id}`}
          />
        </Helmet>

        <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding events-details-container">
          <div>
            {!event.is_event_open && (
              <ClosedEventDesktop redirectToList={redirectToList} />
            )}
            <section className="events-details-desktop">
              <div className="events-details-cover hidden-xs">
                <div className="details-header-info">
                  <div className="event-name-cover">
                    <p className="event-name-top-header">{event.name}</p>
                  </div>
                  <div className="event-micro-detail-cover">
                    <p className="event-micro-date-detail">
                      {event.datedString} | {event.city}, {event.state}
                    </p>
                  </div>
                </div>
                {event.is_event_open && (
                  <div className="register-desktop hidden-xs">
                    <button
                      type="button"
                      className="registration-btn-desktop"
                      onClick={clickedRegister}
                      disabled={isRegisterDisabled}
                    >
                      {registrationStatus}
                    </button>
                  </div>
                )}
              </div>
              <div className="event-banner-cover">
                <div className="top-back-details-btn visible-xs">
                  <div className="arrow-left" onClick={redirectToList} />
                </div>
                <img
                  src={event.image}
                  className="event-banner"
                  alt={event.name}
                />
              </div>
            </section>

            <div className="details-page-cover">
              <div className="visible-xs">
                <div className="events-details-cover">
                  <div className="details-header-info">
                    <div className="event-name-cover">
                      <p className="event-name-top-header">{event.name}</p>
                    </div>
                    <div className="event-micro-detail-cover">
                      <p className="event-micro-date-detail-mob">
                        {event.datedString} | {event.city}, {event.state}
                      </p>
                    </div>
                  </div>
                  <div className="event-duration-cover">
                    <p className="event-duration">
                      {event.eventDays < 10 && '0'}
                      {event.eventDays} Day
                      {event.eventDays > 1 && 's'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="visible-xs">
                <div className="organoser-info">
                  <p className="organiser-commity-header">
                    Organization Committee/Body
                  </p>
                  <p className="organizing-body-name">{event.organizer}</p>
                </div>
                {event.fees > 0 && (
                  <div className="event-fee-container">
                    <p className="fee-details">Fee: Rs {event.fees}</p>
                  </div>
                )}
                <div>
                  <div className="event-details-cover">
                    <p className="event-details-page">{event.description}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="events-details-desktop hidden-xs">
              <p className="details-text">Details</p>
              <div className="organoser-info">
                <p className="organiser-commity-header">
                  Organization Committee/Body
                </p>
                <p className="organizing-body-name">{event.organizer}</p>
              </div>
              {event.fees > 0 && (
                <div className="event-fee-container">
                  <p className="fee-details">Fee: Rs {event.fees}</p>
                </div>
              )}
              <div>
                <div className="event-details-cover">
                  <p className="event-details-page">{event.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {event.is_event_open && !isLoadingDetail && (
          <div
            className="register-bottom visible-xs"
            onClick={clickedRegister}
            disabled={isRegisterDisabled}
          >
            <button className="registration-btn">{registrationStatus}</button>
          </div>
        )}
        {!event.is_event_open && (
          <div className="visible-xs">
            <ClosedEventMobile />
            <div className="register-bottom" onClick={redirectToList}>
              <button className="registration-btn">
                {eventNotFound.buttonText}
              </button>
            </div>
          </div>
        )}
        <section className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
          <SuggestedCases
            suggestions={event.suggested_cases}
            discussionInViewId=""
            sourceType="event"
          />
        </section>
        {!OtpVerified && loginPopupTitle !== '' && (
          <LoginPopup
            action={loginPopupTitle}
            togglePopup={() => togglePopup('')}
          />
        )}
      </Fragment>
    );
  }

  if (isLoadingDetail) {
    return (
      <div
        className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding"
        style={{ marginTop: '20px' }}
      >
        <NewsLoader />
      </div>
    );
  }

  return (
    <div className="empty-event">
      <h1 style={{ textAlign: 'center' }}>No events found</h1>
    </div>
  );
};

const ClosedEventDesktop = ({ redirectToList }) => (
  <section className="closed-event hidden-xs">
    <h1>{eventNotFound.title}</h1>
    <p>{eventNotFound.description}</p>
    <button type="button" onClick={redirectToList}>
      {eventNotFound.buttonText}
    </button>
  </section>
);

const ClosedEventMobile = () => (
  <section className="closed-event closed-event-mobile">
    <h1>{eventNotFound.title}</h1>
    <p>{eventNotFound.description}</p>
  </section>
);

export default EventsDetails;
