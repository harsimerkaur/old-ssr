import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import window from 'global/window';
import { routesForNavigation } from '../constants/AppConstants';
import { useIsMobile } from '../actions/VerifyMobileAction';

export function useShouldShowTabs() {
  const { location } = useSelector(store => store.router);
  const { pathname, key } = location;

  const canHaveBackButton =
    routesForNavigation.filter(eachRoute => pathname.includes(eachRoute.name))
      .length > 0;
  if (canHaveBackButton) {
    return key === null;
  }
  return true;
}

function getDesktopHeight(grantedAccess, isOtpVerified, isHomeRoute) {
  const grantedHeight = grantedAccess ? 0 : 42;
  const headerMain = 57.19;
  const moreSpacing = 10;
  const topBannerHeight =
    (!isOtpVerified && !isHomeRoute) || !grantedAccess || window.scrollY
      ? 0
      : 70;

  return `${grantedHeight + headerMain + moreSpacing + topBannerHeight}px`;
}

function getMobileHeight(grantedAccess, shouldShowTabs, OtpVerified) {
  const grantedHeight = grantedAccess ? 0 : 30;
  // const coronaBannerHeight = isCovidRoute ? 0 : 0;
  // const topBannerHeight = !grantedAccess || window.scrollY ? 0 : 70;
  let headerMain = 0;
  if (shouldShowTabs) {
    headerMain = OtpVerified ? 104 : 56;
  } else {
    headerMain = 40;
  }
  const moreSpacing = 12;

  return `${grantedHeight + headerMain + moreSpacing}px`;
}

export function useMainComponentMargin() {
  const isMobileViewport = useIsMobile();
  const shouldShowTabs = useShouldShowTabs();
  const { grantedAccess, OtpVerified } = useSelector(
    store => store.authenticationReducer
  );
  const { location } = useSelector(store => store.router);
  // const isCovidRoute = location.pathname.startsWith('covid');
  const isHomeRoute = location.pathname === '';
  const [margin, setMargin] = useState(
    isMobileViewport
      ? getMobileHeight(grantedAccess, shouldShowTabs, OtpVerified, isHomeRoute)
      : getDesktopHeight(grantedAccess, OtpVerified, isHomeRoute)
  );

  const updateMargin = () => {
    setMargin(
      isMobileViewport
        ? getMobileHeight(
            grantedAccess,
            shouldShowTabs,
            OtpVerified,
            isHomeRoute
          )
        : getDesktopHeight(grantedAccess, OtpVerified, isHomeRoute)
    );
  };
  useEffect(() => {
    window.addEventListener('scroll', updateMargin);
    return () => {
      window.addEventListener('scroll', updateMargin);
    };
  }, []);

  return margin;
}

export function useCalculateNewNotificationCount() {
  const { count } = useSelector(store => store.notificationReducer);
  if (count > 9) {
    return '+9';
  }
  if (count === 0) {
    return '';
  }
  return count;
}
