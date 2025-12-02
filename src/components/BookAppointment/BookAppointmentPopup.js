import React from 'react';
import Modal from '../helpers/Modal';

const BookAppointmentPopup = ({ modalObject, doctorsUsername }) => {
  const {
    CROSS_URL,
    CROSS_BASE_URL,
    CROSS_LISTING_HEADERS_CONFIG,
  } = process.env;

  function iframeLoaded() {
    window.frames[0].postMessage(
      {
        theme: 'green',
        apiHeaders: CROSS_LISTING_HEADERS_CONFIG,
      },
      CROSS_BASE_URL
    );
  }

  return (
    <Modal
      {...modalObject}
      headerJSX={<div className="discussion-likes-list-header">Cross</div>}
      wrapperClassName="book-appointment-wrapper"
    >
      <iframe
        onLoad={iframeLoaded}
        className="book-appointment-cross"
        src={CROSS_URL.replace('{CUROFY_DOCTOR_ID}', doctorsUsername)}
        frameBorder="0"
        title={doctorsUsername}
      />
    </Modal>
  );
};

export default BookAppointmentPopup;
