import React, { useEffect } from 'react';
import Loadable from 'react-loadable';
import { useDispatch, useSelector } from 'react-redux';
import Cookies from 'js-cookie';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { useRouteChange } from './helpers';
import '../../stylesheets/header.scss';
import { getAndUpdateFiltersForWeb } from '../../actions/discussion';

const HeaderWeb = Loadable({
  loader: () => import(/* webpackChunkName: "headerweb" */ '../HeaderWeb'),
  loading: () => null,
  modules: ['../HeaderWeb'],
  webpack: () => [require.resolveWeak('../HeaderWeb')],
});

const HeaderMobile = Loadable({
  loader: () =>
    import(/* webpackChunkName: "headermobile" */ '../HeaderMobile'),
  loading: () => null,
  modules: ['../HeaderMobile'],
  webpack: () => [require.resolveWeak('../HeaderMobile')],
});

const Header = ({ renderSearchOnHeader }) => {
  const isMobileViewport = useIsMobile();

  const dispatch = useDispatch();
  const { flatFilters, filters } = useSelector(
    store => store.discussionReducer
  );
  useRouteChange();
  useEffect(() => {
    const cookies = Cookies.get();
    // Get and Set filters, flatFilters and selectedFilter in redux store.
    if (
      !(flatFilters && flatFilters.length) ||
      (!(filters && filters.length) && cookies)
    ) {
      dispatch(getAndUpdateFiltersForWeb(cookies));
    }
    return () => {
      const mainElement = document.querySelector('main');
      if (mainElement !== null) {
        mainElement.style.marginTop = '0px';
      }
    };
  }, []);

  return (
    <header>
      {isMobileViewport ? (
        <HeaderMobile renderSearchOnHeader={renderSearchOnHeader} />
      ) : (
        <HeaderWeb renderSearchOnHeader={renderSearchOnHeader} />
      )}
    </header>
  );
};

export default Header;
