import React, { Fragment } from 'react';
import { useSelector } from 'react-redux';
import Loadable from 'react-loadable';
import { useModal } from '../helpers/Modal';
import { parseText } from '../../helpers/helperFunctions';
import '../../componentcss/discussioncommentsmobile.css';
import { DISCUSSION_FEED_TYPE } from '../../constants/AppConstants';

const DiscussionLikesList = Loadable({
  loader: () =>
    import(/* webpackChunkName: "disclikeslist" */ '../DiscussionLikesList'),
  loading: () => null,
  modules: ['../DiscussionLikesList'],
  webpack: () => [require.resolveWeak('../DiscussionLikesList')],
});

const DiscussionCommentsMobile = ({
  discussionId,
  answerText,
  noHelpful,
  togglePopup,
  feedType = DISCUSSION_FEED_TYPE.DISCUSSIONS,
  numOfViews,
  numOfAnswers,
}) => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);

  const [likesModal, toggleLikesListModal] = useModal();

  function handleLikesClick(e) {
    e.stopPropagation();
    if (OtpVerified) {
      toggleLikesListModal();
    } else {
      togglePopup('view who liked this discussion');
    }
  }
  if (!(answerText === '' && noHelpful === 0 && numOfViews === 0)) {
    if (feedType === DISCUSSION_FEED_TYPE.DISCUSSIONS) {
      return (
        <div className="discussion-comment-details">
          <p className="discussion-name-count-answer">
            {parseText(answerText)}
          </p>
          {noHelpful > 0 && (
            <Fragment>
              <p className="discussion-count-likes" onClick={handleLikesClick}>
                {noHelpful} Like{noHelpful > 1 ? 's' : ''}
              </p>
              <DiscussionLikesList
                likesModal={likesModal}
                noHelpful={noHelpful}
                discussionId={discussionId}
              />
            </Fragment>
          )}
        </div>
      );
    }
    return (
      <div className="discussion-comment-details drug-actions-details">
        {numOfViews ? (
          <p className="num-of-views">
            {numOfViews} View{numOfViews > 1 ? 's' : ''}
          </p>
        ) : null}
        {noHelpful ? (
          <Fragment>
            <p className="discussion-count-likes" onClick={handleLikesClick}>
              {numOfViews ? ',' : ''} {noHelpful} Like{noHelpful > 1 ? 's' : ''}
            </p>
            <DiscussionLikesList
              likesModal={likesModal}
              noHelpful={noHelpful}
              discussionId={discussionId}
            />
          </Fragment>
        ) : null}
        {numOfAnswers ? (
          <p className="discussion-name-count-answer">
            {noHelpful || numOfViews ? ',' : ''} {numOfAnswers} Answer
            {numOfAnswers > 1 ? 's' : ''}
          </p>
        ) : null}
      </div>
    );
  }
  return null;
};

export default DiscussionCommentsMobile;
