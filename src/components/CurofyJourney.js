import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { redirectUser } from '../actions/authentication';

const CurofyJourney = () => {
  const { OtpVerified, profile } = useSelector(
    store => store.authenticationReducer
  );
  const { location } = useSelector(store => store.router);
  const { pathname } = location;
  const { alternate_username: alternateUsername } = profile.user;
  const dispatch = useDispatch();

  useEffect(() => {
    if (OtpVerified) {
      window.location.href = `${pathname}/${alternateUsername}`;
    } else {
      dispatch(redirectUser());
    }
  }, [OtpVerified, alternateUsername]);

  return null;
};

export default CurofyJourney;
