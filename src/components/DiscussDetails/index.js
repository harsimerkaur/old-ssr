import React, { Fragment, useEffect, useRef, useState } from 'react';
import Loadable from 'react-loadable';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import {
  getAds,
  getDiscussionData,
  setDiscussionAction,
  updateDiscussionViewedFromFeed,
} from '../../actions/discussion';
import { useIsBot, useIsMobile } from '../../actions/VerifyMobileAction';
import { AD_UI_TYPE } from '../../constants/AppConstants';
import { tryFn, waitForElement } from '../../helpers/helperFunctions';
import { Mixpanel } from '../../mixpanel';
import DiscussionAdCard from '../DiscussionsAdCard';
import WebCarousel from '../GalleryBox/WebCarousel';
import NotFoundBanner from '../NotFoundBanner';
import RightMostSideLoading from '../RightMostSideLoading';
import DiscussData from './DiscussData';
import { updateStylesAsPerFixedAnswerBoxMobile } from './helpers';
import CircularLoaderPlaceholder from '../CircularLoaderPlaceholder';
import AdCarousel from '../AdCarousel';

const LoginBanner = Loadable({
  loader: () => import(/* webpackChunkName: "loginbanner" */ '../LoginBanner'),
  loading: () => null,
  modules: ['../LoginBanner'],
  webpack: () => [require.resolveWeak('../LoginBanner')],
});

const SuggestedCases = Loadable({
  loader: () =>
    import(/* webpackChunkName: "suggestedcases" */ '../SuggestedCases'),
  loading: () => null,
  modules: ['../SuggestedCases'],
  webpack: () => [require.resolveWeak('../SuggestedCases')],
});

const LoaderContainer = styled.div`
  background-color: white;
  padding: 1rem;
  width: 100%;
  display: flex;
  justify-content: center;
`;

const DiscussDetails = ({ location, match }) => {
  const { discParam } = match.params;
  const dispatch = useDispatch();
  const {
    actionType: dActionType,
    discussionHash,
    suggestionHash,
    ads: discussionAds = [],
  } = useSelector(store => store.discussionReducer);
  const {
    RGFeed,
    OtpVerified,
    SessionId: sessionId,
    UserName: userName,
  } = useSelector(store => store.authenticationReducer);
  const [discussionNotFound, setDiscussionNotFound] = useState(false);
  const [adsFetched, setAdsFetched] = useState(false);
  const source = tryFn(() => location.state.source, 'direct');
  let GSKAdIndexInAds = discussionAds.findIndex(
    ad => ad.discussion_reference_link
  );
  const isMobileViewport = useIsMobile();
  const isBotRequest = useIsBot();

  const discussionData = discussionHash[discParam] || {};
  const suggestionsData = suggestionHash[discParam] || {};

  // Discussion Ads related state==============================

  function fetchDiscussion() {
    setDiscussionNotFound(false);
    dispatch(getDiscussionData(discParam));
  }

  useEffect(() => {
    Mixpanel.track('NewsFeedScreen', {
      action: 'shown',
      screen: 'detailscreen',
      source,
    });
    fetchDiscussion();
  }, [discParam, OtpVerified]);

  const isDiscussionLoading = Object.keys(discussionData).length === 0;
  const isSuggestionsLoading = Object.keys(suggestionsData).length === 0;
  useEffect(() => {
    updateStylesAsPerFixedAnswerBoxMobile();
  });

  function checkAdsDOMElementLoaded() {
    waitForElement(`#ad-card-${discussionAds[0].discussion_id}`, 3000)
      .then(() => {
        setAdsFetched(true);
      })
      .catch(() => {});
  }
  useEffect(() => {
    if (
      dActionType === 'FETCHED_DISCUSSION_DETAIL' ||
      dActionType === 'FETCHED_DISCUSSION_SUGGESTION'
    ) {
      dispatch(setDiscussionAction());
    }
    if (dActionType === 'DISCUSSION_NOT_FOUND') {
      dispatch(setDiscussionAction());
      setDiscussionNotFound(true);
    }
    if (
      dActionType === 'FETCHED_DISCUSSION_ADS/SUCCESS' ||
      dActionType === 'FETCHED_DISCUSSION_ADS/ERROR'
    ) {
      if (discussionAds && discussionAds.length) {
        checkAdsDOMElementLoaded();
      } else {
        setAdsFetched(true);
      }
    }
  }, [dActionType]);

  function checkIfLoginBannerCanBeShown() {
    if (
      typeof window === 'undefined' ||
      RGFeed ||
      OtpVerified ||
      isMobileViewport === false ||
      isBotRequest
    ) {
      return false;
    }
    return !(isDiscussionLoading || isSuggestionsLoading);
  }

  if (discussionNotFound) {
    return (
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        <NotFoundBanner title="Discussion Does Not Exists!!" />
      </div>
    );
  }
  return (
    <Fragment>
      {isDiscussionLoading || !adsFetched ? (
        <div className="fullscreen-overlay" />
      ) : null}
      {isMobileViewport && <AdCarousel AdUIType={AD_UI_TYPE.SMALL_IMAGE} />}
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        {isDiscussionLoading || !adsFetched ? (
          <LoaderContainer className="loader-container">
            <CircularLoaderPlaceholder />
          </LoaderContainer>
        ) : (
          <DiscussData
            discussionData={discussionData}
            discussionId={discParam}
            rgFeedData={RGFeed}
          />
        )}
      </div>
      <div className="col-xs-12 col-sm-12 col-md-4 col-lg-4 discussion-suggested discussion-ads">
        {!isMobileViewport ? <AdCarousel /> : null}
        {isSuggestionsLoading || !adsFetched ? (
          <div className="hidden-xs">
            <RightMostSideLoading />
          </div>
        ) : (
          <SuggestedCases
            suggestions={suggestionsData.suggestions}
            discussionInViewId={discParam}
            sourceType="discuss-details"
          />
        )}
      </div>
      {checkIfLoginBannerCanBeShown() && <LoginBanner />}
    </Fragment>
  );
};

export default DiscussDetails;
