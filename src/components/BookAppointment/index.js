import React, { Fragment, useEffect } from 'react';
import BookAppointmentPopup from './BookAppointmentPopup';
import { useModal } from '../helpers/Modal';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/experiment_banner_links.css';
import '../../componentcss/bookappointment.css';

const BookAppointment = ({
  doctorsName,
  doctorsUsername,
  showMobile = false,
  showDesktop = false,
  hasAccess = false,
  source = 'direct',
}) => {
  const [modalObject, toggleModal] = useModal();

  useEffect(() => {
    const messageListner = e => {
      if (
        e.type === 'message' &&
        (e.data === 'SUCCESS_LEAD_PAGE' ||
          e.data === 'SUCCESS_APPOINTMENT_BOOKED')
      ) {
        if (modalObject.isShown) {
          toggleModal();
        }
      }
    };

    if (window.addEventListener) {
      window.addEventListener('message', messageListner);
    } else if (window.attachEvent) {
      // ie8
      window.attachEvent('onmessage', messageListner);
    }
    return () => {
      if (window.removeEventListener) {
        window.removeEventListener('message', messageListner);
      } else if (window.detachEvent) {
        // ie8
        window.detachEvent('onmessage', messageListner);
      }
    };
  });

  function openModalBookAppointment() {
    toggleModal();
    Mixpanel.track('WebBookAppointmentButton', {
      action: 'click',
      click_source: source,
    });
  }

  // TODO: Book appointment temporarily hidden
  // if (!hasAccess) {
  //   return null;
  // }
  if (1) {
    return null;
  }
  return (
    <Fragment>
      {showMobile && !modalObject.isShown && (
        <button
          onClick={openModalBookAppointment}
          className="banner-links visible-xs"
          type="button"
        >
          Book Appointment
          <br />
          {false && <span>No Payment Required</span>}
        </button>
      )}
      {showDesktop && (
        <div className="clearfix book-appointment-desktop">
          <button type="button" onClick={openModalBookAppointment}>
            Book Appointment
          </button>
        </div>
      )}
      <BookAppointmentPopup
        modalObject={modalObject}
        toggleModal={toggleModal}
        doctorsName={doctorsName}
        doctorsUsername={doctorsUsername}
      />
    </Fragment>
  );
};

export default BookAppointment;
