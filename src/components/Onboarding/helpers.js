import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push, replace } from 'connected-react-router';

export function useOtpGenerationFailed(dispatch) {
  const { errorMessage } = useSelector(store => store.authenticationReducer);

  useEffect(() => {
    dispatch({
      type: 'OTP_GENERATION_FAILED',
      payload: errorMessage,
    });
  }, [errorMessage]);
}

export function useActionChange() {
  const { actionType } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    if (actionType === 'PROFILE/UPDATE') {
      dispatch(push('/home'));
    }
  }, [actionType]);
}

export function useIsMounted() {
  const dispatch = useDispatch();
  const { flagLogin } = useSelector(store => store.authenticationReducer);

  useEffect(() => {
    if (flagLogin !== 1) {
      dispatch(push('/login'));
    }
  }, [flagLogin]);
}

export function useOtpVerification() {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    if (OtpVerified) {
      dispatch(replace('/home'));
    }
  }, [OtpVerified]);
}
