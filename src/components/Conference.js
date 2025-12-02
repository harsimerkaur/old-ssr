import React, { Fragment, useEffect, useReducer } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import NotFoundBanner from './NotFoundBanner';
import NewsLoader from './NewsLoader';
import { getConferenceDetails } from '../actions/ComponentAction';
import isMobile from '../actions/VerifyMobileAction';
import GenieStore from '../stores/GenieStore';
// import { isLoggedIn } from '../utils/auth';
import ActionConstants from '../constants/ActionConstants';
import withAppHeader from './AppHeaderHoc';
import '../componentcss/genie-component.css';

function isLoggedIn() {
  return true;
}

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ './Feedback'),
  loading: () => null,
  modules: ['./Feedback'],
  webpack: () => [require.resolveWeak('./Feedback')],
});

function getCouponHeaderComponent(organizer) {
  const GenieHeader = withAppHeader(
    'app-header-text',
    organizer,
    GenieStore,
    ActionConstants.FETCHED_CONFERENCE,
    '/genie'
  );
  GenieHeader.displayName = 'GenieHeader';
  return <GenieHeader />;
}

const initialState = {
  isFetching: true,
  isCouponNotFound: false,
  couponImage: '',
  sessionImage: '',
  conferenceName: '',
  conferenceDiscussions: [],
  openedFromWeb: true,
};

function reducer(state, action) {
  switch (action.type) {
    case ActionConstants.FETCHED_CONFERENCE:
      const {
        coupon_image,
        session_image,
        name,
        conference_discussions,
        opened_from_web,
      } = action.payload;
      return {
        isFetching: false,
        isCouponNotFound: false,
        couponImage: coupon_image,
        sessionImage: session_image,
        conferenceName: name,
        conferenceDiscussions: conference_discussions,
        openedFromWeb: opened_from_web,
      };
    case ActionConstants.CONFERENCE_NOT_FOUND:
      return {
        ...initialState,
        isFetching: false,
        isCouponNotFound: true,
      };
    default:
      return state;
  }
}

function useFetchedConference(dispatch) {
  function fetchedConference(data) {
    dispatch({ type: ActionConstants.FETCHED_CONFERENCE, payload: data });
  }

  useEffect(() => {
    GenieStore.addChangeListener(
      ActionConstants.FETCHED_CONFERENCE,
      fetchedConference
    );
    return () =>
      GenieStore.removeChangeListener(
        ActionConstants.FETCHED_CONFERENCE,
        fetchedConference
      );
  }, []);
}

function useConferenceNotFound(dispatch) {
  function conferenceNotFound() {
    dispatch({ type: ActionConstants.CONFERENCE_NOT_FOUND });
  }
  useEffect(() => {
    GenieStore.addChangeListener(
      ActionConstants.CONFERENCE_NOT_FOUND,
      conferenceNotFound
    );
    return () =>
      GenieStore.removeChangeListener(
        ActionConstants.CONFERENCE_NOT_FOUND,
        conferenceNotFound
      );
  });
}

const Conference = ({ params: { couponId } }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const couponHashId = couponId.split('-')[0];

  useEffect(() => {
    getConferenceDetails({
      couponId: couponHashId,
    });
  }, [couponId]);
  useFetchedConference(dispatch);
  useConferenceNotFound(dispatch);

  const organizerName =
    state.conferenceName === '' ? 'Coupon Code' : state.conferenceName;

  return (
    <div className="coupon-component">
      <Helmet>
        <meta charSet="utf-8" />
        <title>Curofy Genie Tab</title>
      </Helmet>
      {isMobile.any() && getCouponHeaderComponent(organizerName)}
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        {getComponentToRender(state, couponId)}
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {isLoggedIn() && !isMobile.any() && <Feedback />}
      </div>
    </div>
  );
};

function getComponentToRender(state, couponId) {
  const { isCouponNotFound, isFetching, ...otherConferenceDetails } = state;
  if (isCouponNotFound) {
    return <NotFoundBanner title="Coupon not found" />;
  } else {
    if (isFetching) {
      return <NewsLoader />;
    } else {
      return (
        <ConferenceDetails {...otherConferenceDetails} couponId={couponId} />
      );
    }
  }
}

const ConferenceDetails = ({
  conferenceName,
  sessionImage,
  couponImage,
  conferenceDiscussions,
  openedFromWeb,
  couponId,
}) => (
  <Fragment>
    <div className="conference-content conference-name">{conferenceName}</div>
    {sessionImage !== null && (
      <img
        src={sessionImage}
        className="conference-session-image"
        alt={`Session description for ${conferenceName}`}
      />
    )}
    <Link
      to={`/genie/coupon/${couponId}/image`}
      className="conference-content conference-coupon"
    >
      <img src={couponImage} alt={`${conferenceName}'s Coupon`} />
      Delegate Pass
    </Link>
    {conferenceDiscussions.map(disc => {
      if (openedFromWeb) {
        return (
          <Link
            key={disc.hash_id}
            to={{
              pathname: `/discussion/${disc.hash_id}`,
              state: { source: 'conference' },
            }}
            className="conference-content conference-discussions"
          >
            {disc.title}
          </Link>
        );
      } else {
        return (
          <a
            key={disc.hash_id}
            href={`route://discuss/${disc.id}`}
            className="conference-content conference-discussions"
          >
            {disc.title}
          </a>
        );
      }
    })}
  </Fragment>
);

export default Conference;
