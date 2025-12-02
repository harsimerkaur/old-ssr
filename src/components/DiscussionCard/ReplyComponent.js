import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CSSTransition } from 'react-transition-group';
import DiscussionUserInfo from '../DiscussionUserInfo';
import LikeIcon from '../icons/LikeIcon';
import LikedIcon from '../icons/LikedIcon';
import { replyHelpfulAction } from '../../actions/discussion';
import { parseText } from '../../helpers/helperFunctions';
import { Mixpanel } from '../../mixpanel';

const ReplyComponent = ({ reply, discussionId, answerId, togglePopup }) => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();

  const {
    reply_id: replyId,
    is_helpful: isHelpful,
    user: replyUser,
    text: replyText,
    no_helpful: noHelpful,
  } = reply;
  function toggleReplyHelpful() {
    if (OtpVerified) {
      dispatch(
        replyHelpfulAction({
          id: replyId,
          helpful: !isHelpful,
          discussion_id: discussionId,
          answer_id: answerId,
        })
      );
      Mixpanel.track('NewsFeedScreenHelpful', {
        action: isHelpful ? 'helpful' : 'unhelpful',
      });
    } else {
      // toggle login popup
      togglePopup('like a reply');
    }
  }

  return (
    <div className="discussion-answer-reply">
      <DiscussionUserInfo
        key={replyUser.username}
        profilePic={replyUser.image}
        displayName={replyUser.name}
        userTagLine={replyUser.tag_line}
        username={replyUser.username}
        alternateUsername={replyUser.alternate_username}
        userWebFullUrl={replyUser.user_web_full_url}
        isFollowing={replyUser.is_following}
        showFollowUnfollowButton={false}
        showDeleteDiscussion={false}
        showLeaderboardBadge={false}
        fullname={replyUser.fullname}
      />

      <div className="discussion-answer-reply-lower-section">
        <h6
          className="discussion-user-answer"
          dangerouslySetInnerHTML={{
            __html: parseText(replyText),
          }}
        />

        <span
          className={
            isHelpful
              ? 'comment-helpful-mark-no-green'
              : 'comment-helpful-mark-no'
          }
          onClick={toggleReplyHelpful}
        >
          <CSSTransition
            in={isHelpful}
            timeout={350}
            classNames="reply-helpful-toggler"
          >
            {isHelpful ? (
              <LikedIcon classNames="icon-margin-right" />
            ) : (
              <LikeIcon classNames="icon-margin-right" />
            )}
          </CSSTransition>
          {noHelpful}
        </span>
      </div>
    </div>
  );
};

export default ReplyComponent;
