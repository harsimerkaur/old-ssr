import React, { useEffect } from 'react';
import Modal from '../helpers/Modal';
import DiscussionLikesContent from './DiscussionLikesContent';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/discussionlikeslist.css';

const DiscussionLikesList = ({ likesModal, noHelpful, discussionId }) => {
  useEffect(() => {
    if (likesModal.isShown) {
      Mixpanel.track('WebDiscussionLikesShown', {
        discussion_id: discussionId,
      });
    }
  });
  return (
    <Modal
      {...likesModal}
      headerJSX={
        <header className="discussion-likes-list-header">
          {noHelpful} Like{noHelpful === 1 ? '' : 's'}
        </header>
      }
      wrapperClassName="discussion-likes-list-wrapper"
    >
      <div className="discussion-likes-list-content">
        <DiscussionLikesContent discussionId={discussionId} />
      </div>
    </Modal>
  );
};

export default DiscussionLikesList;
