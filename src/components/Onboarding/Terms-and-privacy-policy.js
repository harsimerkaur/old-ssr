import React, { Fragment } from 'react';
import '../../componentcss/loginnewfb.css';

const TermsAndPrivacyPolicy = () => {
  return (
    <Fragment>
      <div style={{ marginTop: '10px' }}>
        <p className="terms_and_condition">
          By registering I accept the
          <a
            href="https://curofy.com/terms"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span> Terms & Conditions </span>
          </a>
          and
          <a
            href="https://curofy.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span> Privacy Policy</span>
          </a>
        </p>
      </div>
    </Fragment>
  );
};

export default TermsAndPrivacyPolicy;
