import React from 'react';
import GrantedAccessBar from '../Header/GrantedAccessBar';
import HeaderMobileWithTabs from './HeaderMobileWithTabs';
import HeaderMobileWithNav from './HeaderMobileWithNav';
import { useHeaderScroll } from '../Header/helpers';
import { useShouldShowTabs } from '../../helpers/appHooks';
import '../../stylesheets/headermobile.scss';
import TopBanner from '../TopBanner';

const HeaderMobile = ({ renderSearchOnHeader }) => {
  const shouldShowTabs = useShouldShowTabs();
  useHeaderScroll();
  return (
    <section className="header-top-mob">
      {/* <TopBanner /> */}
      <GrantedAccessBar />
      {shouldShowTabs ? (
        <HeaderMobileWithTabs renderSearchOnHeader={renderSearchOnHeader} />
      ) : (
        <HeaderMobileWithNav />
      )}
    </section>
  );
};

export default HeaderMobile;
