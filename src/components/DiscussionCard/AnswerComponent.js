import React, { useState, useEffect, useRef, Fragment } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import throttle from 'lodash/throttle';
import AnswerComponentUserSection from './AnswerComponentUserSection';
import AnswerComponentReplySection from './AnswerComponentReplySection';
import DiscussionAnswerTextArea from './DiscussionAnswerTextArea';
import { addReplyAction } from '../../actions/discussion';
import { isInViewport, tryFn } from '../../helpers/helperFunctions';
import { Mixpanel } from '../../mixpanel';
import DiscussionAdCard from '../DiscussionsAdCard';
import { AD_UI_TYPE } from '../../constants/AppConstants';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import AdCarousel from '../AdCarousel';

const AnswerComponent = ({
  answer,
  discussionId,
  toggleAnswerTextBox,
  togglePopup,
  showAd = false,
}) => {
  const dispatch = useDispatch();
  const { ads: discussionAds } = useSelector(store => store.discussionReducer);
  const answerRef = useRef(null);
  const [viewMoreReplies, setMoreReplies] = useState(answer.replies.length > 1);
  const [showReplyTextBox, setShowReply] = useState(false);
  const isMobileViewport = useIsMobile();
  const { replies, answer_id: answerId } = answer;
  const displayReplies = viewMoreReplies ? [replies[0]] : replies;

  // Discussion Ads related state==============================
  const [isAdCardInViewport, setAdCardInViewport] = useState(false);
  const sponsoreddAdsRef = useRef([]);
  // ============================================================

  function checkIfDiscussionCardInViewPort(ads) {
    if (ads && ads.length && ads.length > 1) {
      const adCardElement = document.getElementById(
        `ad-card-${ads[1].discussion_id}`
      );
      if (adCardElement) {
        const inViewPort = isInViewport(adCardElement);
        setAdCardInViewport(prevInViewport => inViewPort);
      }
    }
  }

  useEffect(() => {
    const answerIdToScrollTo = tryFn(
      () => parseInt(window.location.hash.split('#')[1], 10),
      0
    );
    let timeout;
    if (answerId === answerIdToScrollTo) {
      const highlightedAnswer = answerRef.current;
      highlightedAnswer.scrollIntoView({ block: 'center' });
      highlightedAnswer.style.background = '#ddd';
      timeout = setTimeout(() => {
        highlightedAnswer.style.background = '#fff';
        highlightedAnswer.style.transition = 'background 500ms ease-in';
      }, 2000);
    }
    function handleFeedcrolling() {
      checkIfDiscussionCardInViewPort(sponsoreddAdsRef.current);
    }
    const throttledScroll = throttle(handleFeedcrolling, 2000);
    window.addEventListener('scroll', throttledScroll);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('scroll', throttledScroll);
    };
  }, []);

  useEffect(() => {
    if (discussionAds && discussionAds.length) {
      sponsoreddAdsRef.current = discussionAds;
    }
  }, [discussionAds]);
  function openReplyBox() {
    setShowReply(true);
  }

  function addReply(reply) {
    dispatch(
      addReplyAction({
        discussion_id: discussionId,
        id: answerId,
        reply,
      })
    );
    setMoreReplies(false);
    setShowReply(true);
    Mixpanel.track('NewsFeedScreenSend', {
      type: 'reply',
      discuss_id: discussionId,
      comment_id: answerId,
    });
  }

  function viewReplies() {
    openReplyBox();
    setMoreReplies(false);
  }

  return (
    <Fragment>
      <div className="discussion-user-answer-section" ref={answerRef}>
        <AnswerComponentUserSection
          {...answer}
          discussionId={discussionId}
          togglePopup={togglePopup}
          openReplyBox={openReplyBox}
        >
          {showReplyTextBox && (
            <DiscussionAnswerTextArea
              placeholderText="Reply"
              toggleAnswerTextBox={toggleAnswerTextBox}
              togglePopup={togglePopup}
              addAnswer={addReply}
            />
          )}
          {displayReplies.length > 0 && (
            <AnswerComponentReplySection
              discussionId={discussionId}
              togglePopup={togglePopup}
              replies={replies}
              answerId={answerId}
              viewMoreReplies={viewMoreReplies}
              displayReplies={displayReplies}
              viewReplies={viewReplies}
            />
          )}
        </AnswerComponentUserSection>
      </div>
      {/* {discussionAds &&
      discussionAds.length > 1 &&
      showAd &&
      !isMobileViewport ? (
        <DiscussionAdCard
          ad={discussionAds[1]}
          adUIType={AD_UI_TYPE.SMALL_IMAGE}
          handleViewportIntersection
          DCMTrackingEnable
          discussionCardSelector="answers-ad"
        />
      ) : null} */}

      {showAd ? <AdCarousel AdUIType={AD_UI_TYPE.SMALL_IMAGE} /> : null}
    </Fragment>
  );
};

export default AnswerComponent;
