import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Loadable from 'react-loadable';
import DiscussionUserInfo from '../DiscussionUserInfo';
import DiscussionAnswerOptions from './DiscussionAnswerOptions';
import { answerUpvoteAction } from '../../actions/discussion';
import { parseText } from '../../helpers/helperFunctions';
import { Mixpanel } from '../../mixpanel';

const Placeholder = ({ height }) => <div style={{ height: `${height}px` }} />;

const GalleryBox = Loadable({
  loader: () => import(/* webpackChunkName: "gallerybox" */ '../GalleryBox'),
  loading: () => <Placeholder height={250} />,
  modules: ['../GalleryBox'],
  webpack: () => [require.resolveWeak('../GalleryBox')],
});

const AnswerComponentUserSection = ({
  user,
  text,
  answer_id,
  is_helpful,
  no_helpful,
  is_downvoted,
  no_replies,
  discussionId = '',
  openReplyBox = () => {},
  children = null,
  togglePopup = () => {},
  comment_pic,
}) => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();
  const answerUpvote = (helpful, type) => {
    togglePopup(type ? 'agree an answer' : 'disagree an answer');
    if (OtpVerified) {
      dispatch(
        answerUpvoteAction({
          id: answer_id,
          helpful: !helpful,
          type,
          discussion_id: discussionId,
        })
      );
      Mixpanel.track('NewsFeedScreenHelpful', {
        action: helpful ? 'unhelpful' : 'helpful',
        answer_id,
        discuss_id: discussionId,
        type: 'comment',
      });
    }
  };

  return (
    <div className="discussion-user-answer">
      <div className="discussion-user-answer-upper-section">
        <DiscussionUserInfo
          key={user.username}
          profilePic={user.image}
          displayName={user.name}
          userTagLine={user.tag_line}
          username={user.username}
          alternateUsername={user.alternate_username}
          userWebFullUrl={user.user_web_full_url}
          isFollowing={user.is_following}
          leaderboardLevel={user.leaderboard_level}
          showFollowUnfollowButton={false}
          showDeleteDiscussion={false}
          fullname={user.fullname}
        />
      </div>
      <div className="discussion-user-answer-lower-section">
        <p
          className="discussion-user-answer-text"
          dangerouslySetInnerHTML={{
            __html: parseText(text),
          }}
        />
        {comment_pic && (
          <div style={{ marginBottom: '16px' }}>
            <GalleryBox
              images={[comment_pic]}
              canGoFullScreen
              showLoginOverlay
              togglePopup={togglePopup}
              uId={answer_id}
            />
          </div>
        )}

        {discussionId !== '' && (
          <DiscussionAnswerOptions
            onAgree={() => answerUpvote(is_helpful, true)}
            isHelpful={is_helpful}
            helpfulCount={no_helpful}
            onDisagree={() => answerUpvote(is_downvoted, false)}
            isDownvoted={is_downvoted}
            openReplyBox={openReplyBox}
            replyCount={no_replies}
          />
        )}
        {children}
      </div>
    </div>
  );
};

export default AnswerComponentUserSection;
