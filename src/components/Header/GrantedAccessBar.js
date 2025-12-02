import React from 'react';
import { useSelector } from 'react-redux';
import '../../stylesheets/grantedaccessbar.scss';

const GrantedAccessBar = () => {
  const { OtpVerified, grantedAccess } = useSelector(
    store => store.authenticationReducer
  );
  if (grantedAccess === 0 && OtpVerified) {
    return (
      <div className="verify-bar">Please wait while we verify your account</div>
    );
  }

  return null;
};

export default GrantedAccessBar;
