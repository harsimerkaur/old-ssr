import React from 'react';
import { Link } from 'react-router-dom';
import '../componentscss/econsultbanner.scss';
import { useIsMobile } from '../actions/VerifyMobileAction';

const EConsultBanner = () => {
  const isMobileViewport = useIsMobile();
  return (
    <div className="banner-container row">
      <div className="col-md-7 heading-container">
        <div className="heading-text">
          Consult top doctors in 40+ specialties on video call
        </div>
        {!isMobileViewport ? (
          <div className="sub-heading-text">
            e-Consult – now available on RounGlass Curofy
          </div>
        ) : (
          ''
        )}
      </div>
      <div className="col-md-5 btn-img-container">
        <div className="text-btn-container">
          {isMobileViewport ? (
            <div className="sub-heading-text">
              e-Consult – now available on RounGlass Curofy
            </div>
          ) : (
            ''
          )}
          <div className=" btn-container">
            <Link to="/e-consult">
              <button className="book-appointment-button">
                <label>BOOK APPOINTMENT</label>
              </button>
            </Link>
          </div>
        </div>
        <div className="img-container">
          <img
            src="https://media.curofy.com/e-consult-banner.svg"
            alt="e consult"
          />
        </div>
      </div>
    </div>
  );
};

export default EConsultBanner;
