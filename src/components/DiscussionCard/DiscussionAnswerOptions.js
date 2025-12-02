import React from 'react';

const DiscussionAnswerOptions = ({
  onAgree,
  isHelpful,
  helpfulCount,
  onDisagree,
  isDownvoted,
  openReplyBox,
  replyCount,
}) => (
  <div className="discussion-answer-options">
    <div className="agree-wrapper" onClick={onAgree}>
      <div className={isHelpful ? '-agree-box' : '-ag-box'}>
        <img
          src="https://media.curofy.com/4cfbcb15d23f3273d542f69e64f65619.jpg"
          className="-up-image"
          alt="Agree with answer Curofy Discussion"
        />
        <h6 className={isHelpful ? '-agree-text' : '-ag-text'}>Agree</h6>
      </div>
      {helpfulCount > 0 && (
        <div className="-total-agree-no">{helpfulCount}</div>
      )}
    </div>

    <a onClick={onDisagree}>
      <div>
        <div className={isDownvoted ? '-dw-box' : '-downvote-box'}>
          <div className="-downvote-image">
            <img
              src="https://media.curofy.com/810c73be183fc806f1158a4e8b9b0529.jpg"
              className="-dw"
              alt="Disagree with answer Curofy Discussion"
            />
          </div>
          <div className="-dw-text-div">
            <h6 className={isDownvoted ? '-dw-text' : '-downvote-text'}>
              Disagree
            </h6>
          </div>
        </div>
      </div>
    </a>

    <a onClick={openReplyBox}>
      <div className="reply-box">
        <div className="-reply-image-div">
          <i className="fa fa-reply" aria-hidden="true" />
          &nbsp; Reply
        </div>
        <div className="total-reply">
          {replyCount > 0 && <h6 className="total-reply-no">{replyCount}</h6>}
        </div>
      </div>
    </a>
  </div>
);

export default DiscussionAnswerOptions;
