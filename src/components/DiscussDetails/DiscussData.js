import React, { Fragment, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import styled from 'styled-components';
import DiscussionCard from '../DiscussionCard';
import FooterLinks from './FooterLinks';
import AddNotificationCard from '../AddNotificationCard';
import { useIsMobile, useIsBot } from '../../actions/VerifyMobileAction';
import { getQASchemaJSX, extractText } from './helpers';
import { decideBetweenCaseQuestionTitles } from '../DiscussionCard/helpers';
import { getAPIHost } from '../../helpers/helperFunctions';

const OpenInApp = Loadable({
  loader: () => import(/* webpackChunkName: "openinapp" */ '../OpenInApp'),
  loading: () => null,
  modules: ['../OpenInApp'],
  webpack: () => [require.resolveWeak('../OpenInApp')],
});

const AddNotificationWrapper = styled.div`
  width: 100%;
  margin-bottom: 16px;
`;

const DiscussData = ({ discussionData, discussionId, rgFeedData }) => {
  const isMobileViewport = useIsMobile();
  const isBotRequest = useIsBot();
  const { feedOpenedFromWeb } = useSelector(store => store.discussionReducer);
  const canShowNotificationAndOpenInApp =
    isMobileViewport && !isBotRequest && !rgFeedData && feedOpenedFromWeb;

  useEffect(() => {
    if (canShowNotificationAndOpenInApp) {
      OpenInApp.preload();
    }
  }, []);

  const {
    images,
    title: caseTitle = '',
    question_title: questionTitle = '',
    full_description: fullDescription,
    bnc_open_app: bncOpenApp,
    share_info: shareInfo,
    case_titles: caseTitles = {},
  } = discussionData;

  const {
    hasDiscussionTitle,
    discussionTitle,
  } = decideBetweenCaseQuestionTitles(caseTitle, questionTitle);

  const helmetTitle = hasDiscussionTitle
    ? discussionTitle.charAt(0).toUpperCase() + discussionTitle.slice(1)
    : extractText(fullDescription);
  const helmetCanonicalUrl = `${getAPIHost()}/discussion/${discussionId}`;
  return (
    <Fragment>
      <Helmet>
        <meta charSet="utf-8" /> <title>{helmetTitle}</title>
        <meta name="description" content={fullDescription} />
        {images.length > 0 && (
          <meta property="og:image" content={images[0].url} />
        )}
        <meta property="og:title" content={helmetTitle} />
        <meta property="og:description" content={fullDescription} />
        <meta
          property="og:url"
          content={`https://curofy.com/discussion/${discussionId}`}
        />
        <link rel="canonical" href={helmetCanonicalUrl} />
        {!hasDiscussionTitle && <meta name="robots" content="noindex" />}
        {getQASchemaJSX(discussionData, helmetTitle)}
      </Helmet>

      {canShowNotificationAndOpenInApp && (
        <OpenInApp
          full_description={fullDescription}
          bnc_open_app={bncOpenApp}
          share_info={shareInfo}
          type="discuss"
        />
      )}
      <DiscussionCard
        showAnswerTextBox
        isSingleDiscussion
        discussionId={discussionId}
        defaultDiscussionData={discussionData}
      />
      <FooterLinks source="discuss-details-footer" {...caseTitles} />
      {canShowNotificationAndOpenInApp && (
        <AddNotificationWrapper>
          <AddNotificationCard />
        </AddNotificationWrapper>
      )}
    </Fragment>
  );
};

export default DiscussData;
