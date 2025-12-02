import React, { Fragment, useEffect, useCallback } from 'react';
import throttle from 'lodash/throttle';
import DownloadNowPopup from './DownloadNowPopup';
import { useModal } from '../helpers/Modal';
import { Mixpanel } from '../../mixpanel';

const DownloadNow = () => {
  const [modalObject, toggleModal] = useModal();
  const throttledScroll = useCallback(
    throttle(() => {
      try {
        if (
          window.pageYOffset > window.innerHeight * 0.3 &&
          !window.sessionStorage.getItem('hideDownloadNowPopup') &&
          !window.sessionStorage.getItem('isModelOpen')
        ) {
          Mixpanel.track('AppInstallPopup', {});
          toggleModal();
          window.sessionStorage.setItem('isModelOpen', 1);
        }
      } catch (error) {
        console.log(
          `Some error occurred in toggle download modal, error:${error}`
        );
      }
    }, 1000),
    []
  );

  useEffect(() => {
    window.addEventListener('scroll', throttledScroll);
    return () => {
      window.removeEventListener('scroll', throttledScroll);
    };
  }, []);

  return (
    <Fragment>
      <DownloadNowPopup modalObject={modalObject} toggleModal={toggleModal} />
    </Fragment>
  );
};

export default DownloadNow;
