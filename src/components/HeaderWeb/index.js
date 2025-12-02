import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import '../../stylesheets/headerweb.scss';
import GrantedAccessBar from '../Header/GrantedAccessBar';
import HeaderFilter from '../HeaderFilter';
import TopBanner from '../TopBanner';
import HeaderWebRightSide from './HeaderWebRightSide';

const HeaderWeb = ({ renderSearchOnHeader }) => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const feedLink = OtpVerified ? '/home' : '/';

  return (
    <section className="header-top-web hidden-xs">
      <GrantedAccessBar />
      <TopBanner />
      <div className="header-web-main">
        <div className="header-section-left">
          <Link to={feedLink}>
            <img
              src="https://media.curofy.com/ic_logo_cross_landscape_positive.svg"
              className="curofy-logo"
              alt="Curofy Logo Header"
            />
          </Link>
        </div>
        <div className="header-section-middle">
          {renderSearchOnHeader ? (
            <HeaderFilter plateformCheck="desktop" />
          ) : (
            ''
          )}
        </div>
        <div className="header-section-right">
          <HeaderWebRightSide />
        </div>
      </div>
    </section>
  );
};

export default HeaderWeb;
