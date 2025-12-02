import React from 'react';
import Modal from '../helpers/Modal';
import CrossIcon from '../CrossIcon';
import '../../componentscss/downloadnow.scss';

const DownloadNowPopup = ({ modalObject }) => {
  function closePopup() {
    modalObject.hide();
    window.sessionStorage.setItem('hideDownloadNowPopup', true);
  }
  return (
    <Modal
      headerJSX={<div className="discussion-likes-list-header" />}
      {...modalObject}
      options={{ closeButton: false, onOverlayClicked: closePopup }}
      wrapperClassName="download-now-wrapper"
    >
      <div className="download-now-body">
        <button className="svg-button" onClick={closePopup}>
          <CrossIcon />
        </button>
        <h1 className="bold fs-24">Unlock the full experience of Curofy</h1>
        <div className="support-text">
          Use the mobile app now to have the complete Curofy experience and
          unlock all the best features
        </div>
        <div>
          <a
            href="https://bnc.lt/Website-login"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="download-icon"
              src="https://media.curofy.com/118cef94410dd477f8e23ee15f6bd5ca.jpg"
              alt="Google play icon"
            />
          </a>
        </div>
        <div>
          <a
            href="https://bnc.lt/Website-login"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="download-icon"
              src="https://media.curofy.com/0bdf875334f0edbd260d19cf287dfcd7.jpg"
              alt="App store icon"
            />
          </a>
        </div>
      </div>
    </Modal>
  );
};

export default DownloadNowPopup;
