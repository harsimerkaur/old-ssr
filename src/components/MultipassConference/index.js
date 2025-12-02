import React, { Fragment, useEffect, useReducer } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import NotFoundBanner from '../NotFoundBanner';
import GalleryBox from '../GalleryBox';
import NewsLoader from '../NewsLoader';
import withAppHeader from '../AppHeaderHoc';
import { getConferencePassDetails } from '../../actions/ComponentAction';
import isMobile from '../../actions/VerifyMobileAction';
import GenieStore from '../../stores/GenieStore';
// import { isLoggedIn } from '../../utils/auth';
import ActionConstants from '../../constants/ActionConstants';
import '../../componentcss/genie-component.css';

function isLoggedIn() {
  return true;
}

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ '../Feedback'),
  loading: () => null,
  modules: ['../Feedback'],
  webpack: () => [require.resolveWeak('../Feedback')],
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
  sessionImages: [],
  conferenceName: '',
  conferenceDiscussions: [],
  openedFromWeb: true,
};

function reducer(state, action) {
  switch (action.type) {
    case ActionConstants.FETCHED_CONFERENCE:
      const {
        coupon_image,
        session_images,
        name,
        conference_discussions,
        opened_from_web,
      } = action.payload;
      return {
        isFetching: false,
        isCouponNotFound: false,
        couponImage: coupon_image,
        sessionImages: session_images,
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
    getConferencePassDetails({
      couponId: couponHashId,
    });
  }, [couponId]);
  useFetchedConference(dispatch);
  useConferenceNotFound(dispatch);

  const organizerName =
    state.conferenceName === '' ? 'Delegate Pass' : state.conferenceName;

  return (
    <Fragment>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Curofy Genie Tab</title>
      </Helmet>
      {isMobile.any() && getCouponHeaderComponent(organizerName)}
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding coupon-component">
        {getComponentToRender(state, couponId)}
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {isLoggedIn() && !isMobile.any() && <Feedback />}
      </div>
    </Fragment>
  );
};

function getComponentToRender(state, couponId) {
  const { isCouponNotFound, isFetching, ...otherConferenceDetails } = state;
  if (isCouponNotFound) {
    return <NotFoundBanner title="Delegate Pass not found" />;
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
  sessionImages,
  couponImage,
  conferenceDiscussions,
  openedFromWeb,
  couponId,
}) => {
  return (
    <Fragment>
      <div className="conference-content conference-name">{conferenceName}</div>
      {sessionImages.length !== 0 && (
        <GalleryBox images={sessionImages} canGoFullScreen />
      )}
      <Link
        to={`/genie/conference/${couponId}/image`}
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
                state: { source: 'multipass-conference' },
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
};

export default Conference;
