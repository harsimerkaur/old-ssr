import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Loadable from 'react-loadable';
import LikeIcon from '../icons/LikeIcon';
import LikedIcon from '../icons/LikedIcon';
import AnswersIcon from '../icons/AnswersIcon';
import ShareIcon from '../icons/ShareIcon';
import { useModal } from '../helpers/Modal';

const DiscussionLikesList = Loadable({
  loader: () =>
    import(/* webpackChunkName: "disclikeslist" */ '../DiscussionLikesList'),
  loading: () => null,
  modules: ['../DiscussionLikesList'],
  webpack: () => [require.resolveWeak('../DiscussionLikesList')],
});

const DiscussionCardOptions = ({
  showAnswerTextBox,
  likeClick,
  isHelpful,
  isActionBarVisible,
  isSponsored,
  answerClick,
  discussionId,
  shareText,
  answerCount,
  likeCount,
  isSingleDiscussion,
  togglePopup,
  discussionDetailSource = 'direct', // source for discussion detail
}) => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const { feedOpenedFromWeb } = useSelector(store => store.discussionReducer);
  const [clicked, setClicked] = useState(false);
  const [likesModal, toggleLikesListModal] = useModal();

  function handleLikesClick(e) {
    e.stopPropagation();
    if (OtpVerified) {
      toggleLikesListModal();
    } else {
      togglePopup('view who liked this discussion');
    }
  }

  function handleClick(e) {
    if (isHelpful === false) {
      setClicked(true);
    }
    likeClick(e);
  }

  function answerCountInternalJSX() {
    return (
      <span className="dr-answer-all">
        {`${answerCount} Answer${answerCount > 1 ? 's' : ''}`}
      </span>
    );
  }
  function answerCountJSX() {
    if (!isSingleDiscussion) {
      return (
        <Link
          to={{
            pathname: `/discussion/${discussionId}`,
            state: { discussionDetailSource },
          }}
        >
          {answerCountInternalJSX()}
        </Link>
      );
    }
    return answerCountInternalJSX();
  }

  return (
    <div
      className={`discussion-options ${
        showAnswerTextBox ? 'discussion-options-bottom-border' : ''
      }`}
    >
      <div className="discussion-options-left">
        <span
          role="link"
          onClick={handleClick}
          className={`${isHelpful ? 'is-helpful' : 'is-not-helpful'}`}
        >
          {isHelpful ? (
            <LikedIcon
              classNames={`icon-margin-right ${
                clicked ? 'animation-doing' : ''
              }`}
            />
          ) : (
            <LikeIcon classNames="icon-margin-right" />
          )}
          Like
        </span>

        {/* {!isActionBarVisible && !isSponsored && (
        <span className="hidden-xs" onClick={answerClick}>
          <AnswersIcon classNames="icon-margin-right" />
          Answers
        </span>
      )} */}

        {!isActionBarVisible &&
          !isSponsored &&
          (isSingleDiscussion ? (
            <span role="link" onClick={answerClick}>
              <AnswersIcon classNames="icon-margin-right" />
              Answers
            </span>
          ) : (
            <Link to={`/discussion/${discussionId}`}>
              <span>
                <AnswersIcon classNames="icon-margin-right" />
                Answers
              </span>
            </Link>
          ))}

        <a
          href={
            feedOpenedFromWeb
              ? `https://api.whatsapp.com/send?text=${shareText}`
              : `route://general_share?text=${shareText}`
          }
          target={feedOpenedFromWeb ? '_blank' : '_self'}
          data-text={shareText}
          data-action="share/whatsapp/share"
          rel="noopener noreferrer"
          onClick={e => e.stopPropagation()}
        >
          <span>
            <ShareIcon classNames="icon-margin-right" />
            Share
          </span>
        </a>
      </div>

      <div className="discussion-options-right hidden-xs">
        {!isActionBarVisible && !isSponsored ? answerCountJSX() : null}
        <span role="link" className="total-helpful" onClick={handleLikesClick}>
          {likeCount} Like{likeCount > 1 ? 's' : ''}
        </span>
        <DiscussionLikesList
          likesModal={likesModal}
          noHelpful={likeCount}
          discussionId={discussionId}
        />
      </div>
    </div>
  );
};

export default DiscussionCardOptions;
