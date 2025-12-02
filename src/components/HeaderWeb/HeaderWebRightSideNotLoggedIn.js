import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
const { CROSS_PLUS_URL, RG_DOCTOR_LISTING } = process.env;

const HeaderWebRightSideNotLoggedIn = () => (
  <Fragment>
    <a
      href={`${RG_DOCTOR_LISTING}?ref=old-curofy`}
      className="curofy-login-header-web curofy-button-bordered"
    >
      Book Appointment
    </a>
    <a
      href={`${CROSS_PLUS_URL}?ref=old-curofy`}
      className="curofy-login-header-web curofy-button-background"
    >
      Doctor Login/Signup
    </a>
  </Fragment>
);

export default HeaderWebRightSideNotLoggedIn;
