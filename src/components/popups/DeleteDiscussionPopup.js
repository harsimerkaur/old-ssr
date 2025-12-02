import React, { Fragment } from 'react';
import Modal, { useModal } from '../helpers/Modal';
import DeleteIcon from '../icons/DeleteIcon';
import '../../componentcss/delete-discussion.css';

const DeleteDiscussionPopup = ({ deleteDiscussion }) => {
  const [deleteDiscussionModal, toggleModal] = useModal();
  function handleDeleteDiscussion(e) {
    e.stopPropagation();
    toggleModal();
    deleteDiscussion();
  }
  function stopAndToggleModal(e) {
    e.stopPropagation();
    toggleModal();
  }
  return (
    <Fragment>
      <div>
        <span
          onClick={stopAndToggleModal}
          className="hidden-xs delete_discussion"
        >
          Delete
        </span>
        <span onClick={stopAndToggleModal} className="visible-xs">
          <DeleteIcon />
        </span>
      </div>
      <Modal
        {...deleteDiscussionModal}
        headerJSX={
          <header className="delete-discussion-header">
            Delete confirmation
          </header>
        }
      >
        <Fragment>
          <div className="delete-discussion-content">
            Are you sure you want to delete this post? You will not be able to
            recover this later.
          </div>
          <footer className="delete-discussion-footer">
            <span
              className="delete-discussion-cancel"
              onClick={stopAndToggleModal}
            >
              Cancel
            </span>
            <span
              className="delete-discussion-sure ripple"
              onClick={handleDeleteDiscussion}
            >
              Delete
            </span>
          </footer>
        </Fragment>
      </Modal>
    </Fragment>
  );
};

export default DeleteDiscussionPopup;
