import React, { Fragment, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import PopulateDiscussion from './PopulateDiscussion';
import { useIsMobile } from '../actions/VerifyMobileAction';
import {
  getDiscussionswithFilters,
  clearDiscussions,
  getAds,
} from '../actions/discussion';
import { emptyTopCardTypeValue } from '../actions/authentication';
import {
  getColor,
  airBnbColor,
  mediaSizes,
  feedCardPadding,
} from '../styled/variables';
import { getGreetingAsPerCurrentTime } from '../helpers/helperFunctions';
import { isServer } from '../constants/AppConstants';
import DownloadNow from './DownloadNow';
import AdCarousel from './AdCarousel';

const HelloDoctor = styled.h2`
  font-size: 26px;
  margin: 4px 0;
  color: ${({ theme }) => getColor(theme).text.secondary};
  @media only screen and (max-width: ${mediaSizes.medium}) {
    margin-left: ${feedCardPadding.mobile};
    margin-right: ${feedCardPadding.mobile};
    font-size: 20px;
  }
`;

const Greetings = styled.h3`
  font-size: 40px;
  font-weight: 600;
  line-height: 36px;
  letter-spacing: 0px;
  margin: 0 0 16px;
  color: ${airBnbColor};
  @media only screen and (max-width: ${mediaSizes.medium}) {
    margin-left: ${feedCardPadding.mobile};
    margin-right: ${feedCardPadding.mobile};
    margin-bottom: 8px;
    font-size: 28px;
  }
`;

const UserTaskCard = Loadable({
  loader: () => import(/* webpackChunkName: "usertaskcard" */ './UserTaskCard'),
  loading: () => null,
  modules: ['./UserTaskCard'],
  webpack: () => [require.resolveWeak('./UserTaskCard')],
});

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ './Feedback'),
  loading: () => null,
  modules: ['./Feedback'],
  webpack: () => [require.resolveWeak('./Feedback')],
});

const DiscussionComponent = ({ history }) => {
  const {
    top_card_type: topCardType,
    top_card_value: topCardValue,
    profile: { first_name: firstName = 'Dr' },
    SessionId: sessionId,
    UserName: userName,
  } = useSelector(store => store.authenticationReducer);

  const {
    selectedFilter,
    userTaskDetail = {},
    extraFilters,
    feedOpenedFromWeb,
  } = useSelector(store => store.discussionReducer);

  const dispatch = useDispatch();
  const isMobileViewport = useIsMobile();
  function emptyDiscussionsInStore() {
    dispatch(clearDiscussions(undefined, false));
  }

  // Clear discussions when navigating to route other than current route,
  // or discussion details.
  // Done to handle scrolling back to discussion detail opened.
  if (history) {
    history.listen(location => {
      if (
        !/discussion/.test(location.pathname) &&
        !/home/.test(location.pathname)
      ) {
        emptyDiscussionsInStore();
      }
    });
  }
  function fetchDiscussions(extraParams) {
    let discussionFilters = extraFilters;
    if (selectedFilter.length > 0) {
      let selectedValue = selectedFilter;
      const hasNumber = /\d/;
      if (hasNumber.test(selectedValue)) {
        selectedValue = JSON.parse(selectedValue);
      }
      discussionFilters = [selectedValue, ...discussionFilters];
    }

    let topCardParameters = {};
    if (topCardType) {
      topCardParameters = {
        top_card_type: topCardType,
        top_card_value: topCardValue,
      };
      dispatch(emptyTopCardTypeValue());
    }

    const filters = {
      discuss_filter: JSON.stringify(discussionFilters),
    };
    dispatch(
      getDiscussionswithFilters({
        ...extraParams,
        ...filters,
        ...topCardParameters,
      })
    );
  }
  useEffect(() => {
    if (sessionId && userName) {
      dispatch(getAds());
    }
  }, [sessionId, userName]);

  const showTaskCard = Object.keys(userTaskDetail).length > 0;

  return (
    <Fragment>
      <Helmet>
        <title>Medical case Discussion, Jobs, Quiz & More | Curofy</title>
        <meta
          name="description"
          content="Curofy is a Doctors networking app that enables chat and case discussions. With Curofy, Doctors can easily find other Doctors, chat with them, and connect to collaborate on patient cases and referrals."
        />
        <meta
          property="og:title"
          content="Medical case Discussion, Jobs, Quiz & More | Curofy"
        />
        <meta
          property="og:description"
          content="Curofy is a Doctors networking app that enables chat and case discussions. With Curofy, Doctors can easily find other Doctors, chat with them, and connect to collaborate on patient cases and referrals."
        />
      </Helmet>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        <HelloDoctor>Hey Dr. {firstName}</HelloDoctor>
        {isServer === false && (
          <Greetings>{getGreetingAsPerCurrentTime()}</Greetings>
        )}

        <PopulateDiscussion
          fetchDiscussions={fetchDiscussions}
          source="discuss-feed"
          showAdditionalFilters
        />
      </div>
      {!isMobileViewport && (
        <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback discussion-ads">
          {showTaskCard && <UserTaskCard />}
          <Feedback />
          <AdCarousel carouselElementUniqueId="discuss-feed" />
        </div>
      )}
      {isMobileViewport && feedOpenedFromWeb ? <DownloadNow /> : null}
    </Fragment>
  );
};

export default DiscussionComponent;
