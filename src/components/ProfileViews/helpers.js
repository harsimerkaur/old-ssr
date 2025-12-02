import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import { fetchProfileViews } from '../../actions/extras';
import { Mixpanel } from '../../mixpanel';

export function bncTracking() {
  Mixpanel.track('WebBNC', { type: 'profileviews' });
}

export function useViewsFetch(source) {
  const dispatch = useDispatch();
  const { profile } = useSelector(store => store.authenticationReducer);
  const { profileViews } = useSelector(store => store.extrasReducer);
  const { alternate_username: alternateUsername = {} } =
    profile && profile.user ? profile.user : {};

  useEffect(() => {
    if (alternateUsername === '') {
      dispatch(push('/home'));
      return;
    }
    Mixpanel.track('WebViewedYourProfile', { action: 'page_open', source });
    dispatch(fetchProfileViews(source));
  }, [source, alternateUsername]);

  return profileViews;
}
