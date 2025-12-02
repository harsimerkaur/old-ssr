import React from 'react';
import ReplyComponent from './ReplyComponent';

// otherProps = discussionId, answerId, togglePopup
const AnswerComponentReplySection = ({
  displayReplies,
  viewMoreReplies,
  viewReplies,
  replies,
  ...otherProps
}) => (
  <div className="discussion-reply-thread-section">
    {displayReplies.map(reply => (
      <ReplyComponent key={reply.reply_id} reply={reply} {...otherProps} />
    ))}
    {viewMoreReplies && (
      <p className="other-reply-text-field" onClick={viewReplies}>
        <i
          className="fa fa-ellipsis-v fa-lg"
          style={{
            paddingRight: '5px',
          }}
        />
        View {replies.length - 1} other
        {replies.length > 2 ? ' replies' : ' reply'}
      </p>
    )}
  </div>
);

export default AnswerComponentReplySection;
