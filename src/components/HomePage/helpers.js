import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Mixpanel } from '../../mixpanel';
import { getCount } from '../../actions/extras';

export function useScrollingNavbar() {
  const [isWhiteShown, setWhiteShown] = useState(false);

  function changeInScroll(event) {
    setWhiteShown(event.currentTarget.scrollY >= 800);
  }

  useEffect(() => {
    window.addEventListener('scroll', changeInScroll);
    return () => {
      window.removeEventListener('scroll', changeInScroll);
    };
  }, []);

  return isWhiteShown;
}

export function useFetchCountingData() {
  const { countData } = useSelector(store => store.extrasReducer);
  const { location } = useSelector(store => store.router);
  const dispatch = useDispatch();

  useEffect(() => {
    Mixpanel.track('WebHomePage', {
      action: 'shown',
      screen: 'curofy_home',
    });
    dispatch(getCount());
    if (location && location.key && location.key.length > 0) {
      dispatch(getCount());
    }
  }, []);

  return countData;
}
