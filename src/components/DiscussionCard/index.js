import React, { useState, useEffect, useCallback, Fragment } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Loadable from 'react-loadable';
import SpecialDiscussion from './SpecialDiscussion';
import Tags from './Tags';
import DiscussionUserInfo from '../DiscussionUserInfo';
import DiscussionBody from './DiscussionBody';
import DiscussionMedia from './DiscussionMedia';
import DiscussionCardOptions from './DiscussionCardOptions';
import DrugCardOptions from './DrugCardOptions';
import DiscussionAnswerLoader from './DiscussionAnswerLoader';
import ConcludedAnswerArea from './ConcludedAnswerArea';
import DiscussionAnswerTextArea from './DiscussionAnswerTextArea';
import AnswerComponent from './AnswerComponent';
import DiscussionCommentsMobile from './DiscussionCommentsMobile';
import useDiscussionPosition from './helpers';
import {
  getDiscussionFromId,
  getDocumentElement,
} from '../../helpers/helperFunctions';
import {
  toggleDiscussionHelpful,
  loadMoreAnswersDetails,
  addAnswerAction,
  followUserAction,
  unFollowUserAction,
  deleteDiscussionAction,
  updateDiscussionViewedFromFeed,
} from '../../actions/discussion';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { Mixpanel } from '../../mixpanel';
import DownloadNow from '../DownloadNow';
import '../../componentcss/discussioncard.css';
import DiscussionAds from './DiscussionAdsComponent';
import {
  AD_UI_TYPE,
  CUROFY_POST_USERNAMES,
  DISCUSSION_FEED_TYPE,
  QUERY_SELECTOR_TYPE,
} from '../../constants/AppConstants';
import ConditionalWrapper from '../ConditionalWrapper';
import DiscussionAdCard from '../DiscussionsAdCard';
import AdCarousel from '../AdCarousel';

const Placeholder = ({ height }) => <div style={{ height: `${height}px` }} />;

const DiscussionPollOptions = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "discussionpolloptions" */ './DiscussionPollOptions'
    ),
  loading: () => null,
  modules: ['./DiscussionPollOptions'],
  webpack: () => [require.resolveWeak('./DiscussionPollOptions')],
});

const LoginPopup = Loadable({
  loader: () =>
    import(/* webpackChunkName: "loginpopup" */ '../Onboarding/LoginPopup'),
  loading: () => null,
  modules: ['../Onboarding/LoginPopup'],
  webpack: () => [require.resolveWeak('../Onboarding/LoginPopup')],
});

const SharedContent = Loadable({
  loader: () =>
    import(/* webpackChunkName: "sharedcontent" */ './SharedContent'),
  loading: () => <Placeholder height={200} />,
  modules: ['./SharedContent'],
  webpack: () => [require.resolveWeak('./SharedContent')],
});

const SponsoreCardButtons = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "sponsorecardbuttons" */ './SponsoreCardButtons'
    ),
  loading: () => <Placeholder height={200} />,
  modules: ['./SponsoreCardButtons'],
  webpack: () => [require.resolveWeak('./SponsoreCardButtons')],
});

const RelatedDiseasesCard = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "relateddiseasescard" */ './RelatedDiseasesCard'
    ),
  loading: () => <Placeholder height={200} />,
  modules: ['./RelatedDiseasesCard'],
  webpack: () => [require.resolveWeak('./RelatedDiseasesCard')],
});

const DiscussionCard = ({
  discussionId,
  defaultDiscussionData = {},
  showAnswerTextBox = false,
  isSingleDiscussion = false,
  source = 'direct',
  discussionFeedType = DISCUSSION_FEED_TYPE.DISCUSSIONS,
}) => {
  const { profile, OtpVerified } = useSelector(
    store => store.authenticationReducer
  );
  const {
    discussionHash,
    userHash,
    feedOpenedFromWeb,
    ads: discussionAds,
    actionType: discussionAction,
  } = useSelector(store => store.discussionReducer);
  const dispatch = useDispatch();
  const [showAnswerBox, setShowAnswerBox] = useState(showAnswerTextBox);

  const [loginPopupTitle, setLoginTitle] = useState('');
  const [pageForAnswers, setPageForAnswers] = useState(0);
  const [shouldFetchMoreAnswers, setShouldFetchMoreAnswers] = useState(true);
  const [areAnswersFetching, setAnswersFetching] = useState(false);
  const [, updateState] = useState();
  // const debounceScrollCard = useRef(
  //   debounce(() => handleDiscussionCardScrolling(), 2000)
  // ).current;
  const forceUpdate = useCallback(() => updateState({}), []);

  const [sponsorAdsInView, setSponsorAdViewed] = useState(false);
  const isMobileViewport = useIsMobile();
  const discussionToRender = getDiscussionFromId(
    discussionHash,
    discussionId,
    defaultDiscussionData
  );
  const {
    user: discussionUser,
    tags,
    title: caseTitle = '',
    question_title: questionTitle = '',
    full_description: fullDescription,
    video_present: videoPresent,
    media = [],
    images = [],
    is_sponsored: isSponsoredCard,
    pdf_present: pdfPresent,
    shared_content: sharedContent,
    buttons = [],
    bottom_text: bottomText = '',
    answer_text: answerText = '',
    no_helpful: helpfulCount,
    is_action_bar_visible: isActionBarVisible,
    is_helpful: isDiscussionHelpful,
    no_answers: numberOfAnswers,
    answers = [],
    share_info: shareInfo,
    poll_options: pollOptions = [],
    poll_answered: pollAnswered,
    concluded_answer: concludedAnswer = {},
    is_edited: isEdited = false,
    special_text: specialText = '',
    show_full_image: showFullImage = false,
    shouldWaitForImage = false,
    areAnswersFetching: areAnsFetching = false,
    hasLoadedAllAnswers = false,
    sponsor_ads: sponsorAds = [],
    disease_tags: diseaseTags = [],
    no_views: numOfViews,
    discussion_reference_link: discussionReferenceLink,
  } = discussionToRender;
  const user = discussionUser && userHash[discussionUser.username];
  const isConcludedDiscussion = Object.keys(concludedAnswer).length > 0;
  let previousIntersectionRatio = 0.0;

  const shouldShowCardOptions = isSponsoredCard ? isActionBarVisible : true;

  // Discussion Ads State
  const [sponsoredCardInViewport, setSponsoredCardInViewport] = useState(false);
  const [pixelUrl, setPixelUrl] = useState();
  const [
    filteredSponsorCardActionURL,
    setFilteredSponsorCardActionURL,
  ] = useState('');
  let deviceIdentifier = '';

  const handleSponsoredCardIntersection = (entries, observer) => {
    entries
      // .filter(entry => entry.isIntersecting)
      .forEach(entry => {
        if (
          entry.isIntersecting &&
          entry.intersectionRatio > previousIntersectionRatio
        ) {
          setSponsoredCardInViewport(true);
        } else {
          setSponsoredCardInViewport(false);
        }

        previousIntersectionRatio = entry.intersectionRatio;
      });
  };

  const sponsoredCarIntersectionObserverHandle = () => {
    const options = {
      rootMargin: '0px',
      threshold: 0.6,
    };

    const observer = new IntersectionObserver(
      handleSponsoredCardIntersection,
      options
    );
    const target = document.getElementById(
      `sponsored-card-discussion-container-${discussionId}`
    );
    if (target) {
      observer.observe(target);
    }
  };

  useEffect(() => {
    if (isSponsoredCard && sponsoredCardInViewport) {
      dispatch(updateDiscussionViewedFromFeed({ discussion_id: discussionId }));
    }
  }, [sponsoredCardInViewport]);

  const showDrugCardOptionsPanel = () => {
    if (
      isMobileViewport &&
      discussionFeedType === DISCUSSION_FEED_TYPE.DRUG_UPDATES &&
      !isSingleDiscussion
    ) {
      return true;
    }
    return false;
  };
  useEffect(() => {
    if (areAnsFetching === false) {
      setPageForAnswers(pageForAnswers + 1);
      setAnswersFetching(false);
      setShouldFetchMoreAnswers(true);
    }
  }, [areAnsFetching]);

  useEffect(() => {
    if (hasLoadedAllAnswers) {
      setShouldFetchMoreAnswers(false);
      setAnswersFetching(false);
    }
  }, [hasLoadedAllAnswers]);

  const DCMPixelHandling = () => {
    let dcmPixel = discussionReferenceLink; // We set this through Admin panel
    if (dcmPixel && dcmPixel.startsWith('http')) {
      dcmPixel = dcmPixel.replace('ord=[timestamp]', `ord=${Date.now()}`);
      dcmPixel = dcmPixel.replace('dc_rdid=', `dc_rdid=${deviceIdentifier}`);
      setPixelUrl(dcmPixel);
    }
  };

  useEffect(() => {
    if (window) {
      deviceIdentifier = localStorage.getItem('device_id');
    }
    if (isSponsoredCard) {
      sponsoredCarIntersectionObserverHandle();
      if (discussionReferenceLink) {
        DCMPixelHandling();
      }
    }
  }, []);

  useEffect(() => {}, []);

  useEffect(() => {
    if (buttons && buttons.length) {
      const buttonState = buttons[0].state;
      setFilteredSponsorCardActionURL(buttons[0][buttonState].action);
    }
  }, [buttons]);

  // const handleDiscussionCardScrolling = () => {

  // };

  const discussionRef = useDiscussionPosition();

  function callDiscussion(e) {
    e.stopPropagation();
    dispatch(updateDiscussionViewedFromFeed({ discussion_id: discussionId }));
    Mixpanel.track('NewsFeedScreen', {
      action: 'clicked_details_screen',
      discuss_id: discussionId,
      screen: 'newsfeed',
    });
  }

  function togglePopup(flag) {
    setLoginTitle(flag.toLowerCase());
  }

  function addAnswer(answer) {
    dispatch(
      addAnswerAction({
        id: discussionId,
        answer,
      })
    );
    Mixpanel.track('NewsFeedScreenSend', {
      type: 'comment',
      discuss_id: discussionId,
      screen: 'newsfeed',
    });
  }

  function focusOnAnswerBoxIfSingleDiscussion() {
    if (showAnswerTextBox && OtpVerified) {
      const replyArea = getDocumentElement(
        'discussion-answer-textbox',
        QUERY_SELECTOR_TYPE
      );
      if (replyArea) {
        replyArea.focus();
      }
    }
  }

  function scrollToAnswerTextbox() {
    if (showAnswerTextBox && OtpVerified) {
      const replyArea = getDocumentElement(
        'discussion-answer-textbox',
        QUERY_SELECTOR_TYPE.ID
      );
      const answerboxArea = getDocumentElement(
        'discussion-add-answer-box answer-field',
        QUERY_SELECTOR_TYPE.CLASS_NAME
      );
      if (replyArea) {
        replyArea.focus();
      }
      // Scroll to answer textbox
      if (answerboxArea && answerboxArea[0]) {
        answerboxArea[0].scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    }
  }

  function viewAnswers(e, scrollToAnswerBox = false) {
    e.stopPropagation();
    forceUpdate();
    setShowAnswerBox(true);
    if (scrollToAnswerBox) {
      scrollToAnswerTextbox();
    } else {
      focusOnAnswerBoxIfSingleDiscussion();
    }
  }

  function toggleHelpful(e) {
    e.stopPropagation();
    if (OtpVerified) {
      const helpfulData = {
        id: discussionId,
        helpful: !isDiscussionHelpful,
      };
      dispatch(toggleDiscussionHelpful(helpfulData));
      Mixpanel.track('NewsFeedScreenHelpful', {
        action: isDiscussionHelpful ? 'unhelpful' : 'helpful',
        type: 'post',
        discuss_id: discussionId,
        screen: 'newsfeed',
      });
    } else {
      togglePopup('like a case');
    }
  }

  function followUser(e) {
    e.stopPropagation();
    const followData = { uname: user.username };
    dispatch(followUserAction(followData));
    Mixpanel.track('NewsFeedScreen', {
      action: 'follow',
      profile_id: user.username,
      screen: 'newsfeed',
    });
  }

  function unFollowUser(e) {
    e.stopPropagation();
    const unFollowData = {
      username1: profile.user.username,
      username2: user.username,
    };
    dispatch(unFollowUserAction(unFollowData));
    Mixpanel.track('NewsFeedScreen', {
      action: 'unfollow',
      profile_id: user.username,
      screen: 'newsfeed',
    });
  }

  function deleteDiscussion() {
    dispatch(deleteDiscussionAction({ id: discussionId }));
    Mixpanel.track('NewsFeedScreenDelete', {
      type: 'post',
      discuss_id: discussionId,
      screen: 'newsfeed',
    });
  }

  function toggleAnswerTextBox(boolean) {
    if (isMobileViewport) {
      setShowAnswerBox(boolean);
    }
  }

  function fetchMoreAnswers() {
    dispatch(
      loadMoreAnswersDetails({
        page: pageForAnswers,
        id: discussionId,
      })
    );
    setAnswersFetching(true);
    Mixpanel.track('NewsFeedScreen', {
      action: 'load_more_answer',
      screen: 'newsfeed',
      discuss_id: discussionId,
      page: pageForAnswers,
    });
  }

  function showLoadMoreOrLoaderAnswers() {
    if (answers.length === 0) {
      return null;
    }
    const areAnswersThere = numberOfAnswers > answers.length;
    if (isSingleDiscussion && areAnswersThere) {
      if (shouldFetchMoreAnswers) {
        if (areAnswersFetching) {
          return <div className="discussion-answers-load-more">Loading...</div>;
        }
        return (
          <div
            className="discussion-answers-load-more"
            onClick={fetchMoreAnswers}
          >
            Load more answers
          </div>
        );
      }
    }
    return null;
  }

  function showCarousel() {
    return (
      discussionFeedType === DISCUSSION_FEED_TYPE.DRUG_UPDATES ||
      (isSingleDiscussion &&
        (discussionUser.username === CUROFY_POST_USERNAMES.DRUG_NEWS ||
          discussionUser.username === CUROFY_POST_USERNAMES.EXPERT_INSIGHTS)) ||
      isSponsoredCard
    );
  }
  const discussionBodyJSX = (
    <Fragment>
      <DiscussionBody
        caseTitle={caseTitle}
        questionTitle={questionTitle}
        fullDescription={fullDescription}
        canShowFullText={isSingleDiscussion}
        isEdited={isEdited}
        isMediaPresent={media.length || images.length}
        discussionType={discussionFeedType}
      />
      {pollOptions.length > 0 && (
        <DiscussionPollOptions
          discussionId={discussionId}
          pollOptions={pollOptions}
          pollAnswered={pollAnswered}
          togglePopup={togglePopup}
        />
      )}
      <DiscussionMedia
        images={images}
        media={media}
        canGoFullScreen={isSingleDiscussion}
        shouldShowFullImage={isSingleDiscussion || showFullImage}
        togglePopup={togglePopup}
        videoPresent={videoPresent}
        pdfPresent={pdfPresent}
        imagesCollage={!showCarousel()}
        preserveHeight={isSponsoredCard}
        discussionId={discussionId}
        sponsoredCardData={
          isSponsoredCard && {
            buttonId: buttons[0].button_id,
            selectedState: buttons[0].state,
            discussionId,
            actionUrl: filteredSponsorCardActionURL,
            discussionReferenceLink: discussionReferenceLink,
          }
        }
      />
    </Fragment>
  );
  if (!user) {
    return null;
  }
  return (
    <div className="discussion-card-container-wrapper">
      {isSponsoredCard &&
      sponsoredCardInViewport &&
      discussionReferenceLink &&
      pixelUrl ? (
        <img
          src={pixelUrl}
          border="0"
          height="1"
          width="1"
          alt="Advertisement"
        />
      ) : null}
      <div
        id={
          isSponsoredCard
            ? `sponsored-card-discussion-container-${discussionId}`
            : ''
        }
        className={`discussion-card-container${
          discussionId === 'random123' || shouldWaitForImage
            ? ' posting-new-discussion'
            : ''
        }${!answers || !answers.length ? ' discussion-card-no-answers' : ''}`}
      >
        {isConcludedDiscussion && (
          <div className="concluded-discussion-header">Concluded Case</div>
        )}
        {isConcludedDiscussion === false && specialText.length > 0 && (
          <SpecialDiscussion specialText={specialText} />
        )}
        {discussionFeedType !== DISCUSSION_FEED_TYPE.DRUG_UPDATES && (
          <DiscussionUserInfo
            profilePic={user.profile_pic}
            displayName={user.display_name}
            userTagLine={user.tag_line}
            username={user.username}
            alternateUsername={user.alternate_username}
            userWebFullUrl={user.user_web_full_url}
            isFollowing={user.is_following}
            leaderboardLevel={user.leaderboard_level}
            deleteDiscussion={deleteDiscussion}
            unFollowUser={unFollowUser}
            followUser={followUser}
            fullname={user.fullname}
          />
        )}
        {isSingleDiscussion && <Tags tags={tags} discussionId={discussionId} />}
        <div className="discussion-case-post">
          {isSingleDiscussion ? (
            <div className="discussion-body-linked">{discussionBodyJSX}</div>
          ) : (
            <ConditionalWrapper
              condition={!isSponsoredCard}
              wrapper={children => (
                <Link
                  to={{
                    pathname: `/discussion/${discussionId}`,
                    state: { source },
                  }}
                >
                  {children}
                </Link>
              )}
            >
              {discussionBodyJSX}
            </ConditionalWrapper>
          )}

          {sharedContent && <SharedContent sharedContent={sharedContent} />}
          {isSponsoredCard && (
            <SponsoreCardButtons
              discussionId={discussionId}
              buttons={buttons}
              bottomText={bottomText}
              togglePopup={togglePopup}
              withBottomMargin={!shouldShowCardOptions}
              discussionReferenceLink={discussionReferenceLink}
            />
          )}
        </div>
        {shouldShowCardOptions && (
          <DiscussionCommentsMobile
            discussionId={discussionId}
            answerText={answerText}
            noHelpful={helpfulCount}
            togglePopup={togglePopup}
            numOfAnswers={numberOfAnswers}
            numOfViews={numOfViews}
            feedType={discussionFeedType}
          />
        )}
        {shouldShowCardOptions && showDrugCardOptionsPanel() ? (
          <DrugCardOptions
            showAnswerTextBox={showAnswerTextBox}
            likeClick={toggleHelpful}
            isHelpful={isDiscussionHelpful}
            isActionBarVisible={isActionBarVisible}
            isSponsored={isSponsoredCard}
            answerClick={viewAnswers}
            discussionId={discussionId}
            shareText={
              shareInfo !== undefined && shareInfo.whatsapp !== undefined
                ? shareInfo.whatsapp.text
                : ''
            }
            isSingleDiscussion={isSingleDiscussion}
            isDrugCardActionDetailsVisble={
              numOfViews || numberOfAnswers || helpfulCount
            }
          />
        ) : (
          shouldShowCardOptions && (
            <DiscussionCardOptions
              showAnswerTextBox={showAnswerTextBox}
              likeClick={toggleHelpful}
              isHelpful={isDiscussionHelpful}
              isActionBarVisible={isActionBarVisible}
              isSponsored={isSponsoredCard}
              answerClick={viewAnswers}
              discussionId={discussionId}
              shareText={
                shareInfo !== undefined && shareInfo.whatsapp !== undefined
                  ? shareInfo.whatsapp.text
                  : ''
              }
              answerCount={numberOfAnswers}
              likeCount={helpfulCount}
              isSingleDiscussion={isSingleDiscussion}
              togglePopup={togglePopup}
              discussionDetailSource={source}
            />
          )
        )}
        {isSingleDiscussion &&
        isMobileViewport &&
        sponsorAds &&
        sponsorAds.length ? (
          <DiscussionAds
            inViewport={sponsorAdsInView}
            sponsorAds={sponsorAds}
          />
        ) : null}
        {isConcludedDiscussion && !isSponsoredCard && (
          <ConcludedAnswerArea
            isSingleDiscussion={isSingleDiscussion}
            titleText="Concluded answer"
            concludedAnswer={concludedAnswer}
          />
        )}
        {showAnswerBox && !isSponsoredCard && (
          <DiscussionAnswerTextArea
            addAnswer={addAnswer}
            togglePopup={togglePopup}
            placeholderText="Answer"
          />
        )}
        {/* {!answers.length &&
        isSingleDiscussion &&
        discussionAds &&
        discussionAds.length > 1 &&
        !isMobileViewport ? (
          <DiscussionAdCard
            ad={discussionAds[1]}
            adUIType={AD_UI_TYPE.SMALL_IMAGE}
            handleViewportIntersection
            DCMTrackingEnable
            discussionCardSelector="no-answers-ad"
          />
        ) : null} */}
        {!answers.length && isSingleDiscussion ? (
          <AdCarousel AdUIType={AD_UI_TYPE.SMALL_IMAGE} />
        ) : null}
        {isSingleDiscussion &&
          numberOfAnswers > 0 &&
          !isSponsoredCard &&
          answers.length === 0 && <DiscussionAnswerLoader />}
        {isSingleDiscussion &&
          isConcludedDiscussion &&
          answers.length > 0 &&
          !isSponsoredCard && (
            <div className="concluded-discussion-all-answers">All Answers</div>
          )}
        {isSingleDiscussion &&
        isMobileViewport &&
        sponsorAds &&
        sponsorAds.length &&
        answers &&
        answers.length ? (
          <div className="answers-heading">Answers ({answers.length})</div>
        ) : null}
        {isSingleDiscussion && !isSponsoredCard
          ? answers.map((answer, index) => (
              <AnswerComponent
                key={answer.answer_id}
                answer={answer}
                discussionId={discussionId}
                toggleAnswerTextBox={toggleAnswerTextBox}
                togglePopup={togglePopup}
                showAd={index === 0}
              />
            ))
          : null}
        {!OtpVerified && loginPopupTitle !== '' && (
          <LoginPopup
            action={loginPopupTitle}
            togglePopup={() => togglePopup('')}
          />
        )}
        {isMobileViewport && feedOpenedFromWeb ? <DownloadNow /> : null}
      </div>
      {!answers.length && isSingleDiscussion ? (
        <div className="answers-empty-state-wrapper">
          <img
            className="no-answers-img"
            alt="no answers yet"
            src="https://media.curofy.com/fb5b73e97537a510f54e53b6236abd5e.jpg"
          />
          <div className="no-answers-text">
            <span> No answers yet! </span>
            <br />
            <span className="no-answers-text">To be the first one,</span>
            <span
              role="link"
              onClick={e => viewAnswers(e, true)}
              className="no-answers-click-here"
            >
              &nbsp;click here
            </span>
          </div>
        </div>
      ) : null}
      {discussionFeedType === DISCUSSION_FEED_TYPE.DISEASE_PAGE && <hr />}
      {!isSponsoredCard && showLoadMoreOrLoaderAnswers()}
      {isSingleDiscussion && diseaseTags && diseaseTags.length ? (
        <RelatedDiseasesCard
          sourceType="Discuss-detail"
          diseaseTags={diseaseTags}
        />
      ) : null}
    </div>
  );
};

export default DiscussionCard;
