import React from 'react';
import { useState } from 'react';
import '../../componentscss/upgradeHeader.scss';
import logo from '../../img/ic-rg-cross.svg';
import DynamicPackageSuit from './DynamicPackageSuit';

export default function UpgradeHeader() {
  const [fixed, setFixed] = useState(true);
  return (
    <header className="cross-header d-flex align-items-center">
      <div className="container-fluid">
        <div className="row justify-content-end justify-content-lg-between">
          <div className="col-3 col-md-4 align-items-center d-flex">
            <DynamicPackageSuit />
          </div>
          <div className="col-6 col-md-4 d-flex justify-content-center">
            <div className="logo-container">
              <a href="/">
                <img src={logo} width="auto" alt="" />
              </a>
            </div>
          </div>
          <div className="col-3 col-md-4 align-items-center justify-content-space-between">
            <div className="menu-container d-flex justify-content-end align-items-center ml-6">
              <div className="header-top-right">
                <a href="https://doctor.rgcross.com/">
                  <button type="button" className="login-btn">
                    Login
                  </button>
                </a>{' '}
                &nbsp; &nbsp; &nbsp;
                <button type="button" className="contact-us-btn">
                  <a
                    href="https://cross.round.glass/contact-us/"
                    style={{ color: '#bb3e17' }}
                  >
                    Contact Us
                  </a>
                </button>
              </div>
              <button type="button" className="menu-btn ">
                {/* <img
                                    width="auto"
                                    src={
                                        "/ic-menu.svg"
                                    }
                                    alt=""
                                /> */}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
