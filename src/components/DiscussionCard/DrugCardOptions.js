import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import CommentIcon from '../icons/CommentIcon';
import ShareIconV2 from '../icons/ShareIconV2';
import HeartIcon from '../icons/HeartIcon';
import { Mixpanel } from '../../mixpanel';
import { updateDiscussionViewedFromFeed } from '../../actions/discussion';

const DiscussionCardOptions = ({
  showAnswerTextBox,
  likeClick,
  isHelpful,
  isActionBarVisible,
  isSponsored,
  discussionId,
  shareText,
  isSingleDiscussion,
  isDrugCardActionDetailsVisble,
}) => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const { feedOpenedFromWeb } = useSelector(store => store.discussionReducer);
  const dispatch = useDispatch();
  function handleClick(e) {
    if (OtpVerified) {
      likeClick(e);
    }
  }

  function shareOnWhatsappJSX() {
    if (feedOpenedFromWeb) {
      return (
        <a
          href={`https://api.whatsapp.com/send?text=${shareText}`}
          target="_blank"
          data-text={shareText}
          data-action="share/whatsapp/share"
          rel="noopener noreferrer"
          onClick={e => e.stopPropagation()}
        >
          <span>
            <ShareIconV2 classNames="icon-margin-right" />
          </span>
        </a>
      );
    }
    return (
      <a target="_self" href={`route://general_share?text=${shareText}`}>
        <span>
          <ShareIconV2 classNames="icon-margin-right" />
        </span>
      </a>
    );
  }

  function goToDiscussionDetail() {
    dispatch(updateDiscussionViewedFromFeed({ discussion_id: discussionId }));
    Mixpanel.track('DrugFeedScreen', {
      action: 'clicked_details_screen',
      discuss_id: discussionId,
      screen: 'drugUpdates',
    });
  }
  return (
    <div
      className={`drug-card-options discussion-options ${
        showAnswerTextBox ? 'discussion-options-bottom-border' : ''
      }
        ${!isDrugCardActionDetailsVisble ? 'drug-card-options-padding' : ''}
      `}
    >
      <div className="discussion-commentbox-container">
        <Link
          to={{
            pathname: `/discussion/${discussionId}`,
            state: 'drug-feed',
          }}
          onClick={goToDiscussionDetail}
          className="discussion-body-linked"
        >
          <div className="comment-box">Write your answer</div>
        </Link>
      </div>
      <span
        role="link"
        onClick={handleClick}
        className={`${isHelpful ? 'is-helpful' : 'is-not-helpful'}`}
      >
        {isHelpful ? (
          <HeartIcon fill="#009b86" stroke="#009b86" />
        ) : (
          <HeartIcon classNames="icon-margin-right" />
        )}
      </span>
      {!isActionBarVisible &&
        !isSponsored &&
        (isSingleDiscussion ? (
          <span role="link">
            <CommentIcon classNames="icon-margin-right" />
          </span>
        ) : (
          <Link to={`/discussion/${discussionId}`}>
            <span>
              <CommentIcon classNames="icon-margin-right" />
            </span>
          </Link>
        ))}
      {shareOnWhatsappJSX()}
    </div>
  );
};

export default DiscussionCardOptions;
