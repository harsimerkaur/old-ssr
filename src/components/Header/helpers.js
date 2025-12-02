import { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hinderDiscussionUpdatesOnRouteChange } from '../../actions/discussion';
import {
  SCROLL_UP_DELTA,
  SCROLL_DOWN_DELTA,
  MARGIN_TOP_FOR_MAIN,
} from '../../constants/AppConstants';
import { useIsMobile } from '../../actions/VerifyMobileAction';

function pushMainContentDown(isMobileViewport) {
  const header = document.querySelector('header');
  if (header !== null) {
    const deviceHeader = header.firstElementChild;
    const mainElement = document.querySelector('main');
    if (deviceHeader !== null && mainElement !== null) {
      const addend = isMobileViewport
        ? MARGIN_TOP_FOR_MAIN.mobile
        : MARGIN_TOP_FOR_MAIN.desktop;
      mainElement.style.marginTop = `${deviceHeader.getBoundingClientRect()
        .height + addend}px`;
      deviceHeader.style.transform = `translate(0, 0)`;
    }
  }
}

function getClientHeight(selector) {
  const node = document.querySelector(selector);
  let height = 0;
  if (node !== null) {
    height = node.getBoundingClientRect().height;
  }
  return [node, height];
}

function getTopMobileHeaderHeight() {
  const coronaHeight = getClientHeight('[data-scrolling="corona"]')[1];
  const backHeaderHeight = getClientHeight(
    '.header-top-mob .go-back-tab-top'
  )[1];
  if (backHeaderHeight !== 0) {
    return backHeaderHeight + coronaHeight;
  }
  const tabbedHeaderHeight = getClientHeight(
    '.header-top-mob [data-scrolling="1"]'
  )[1];
  if (tabbedHeaderHeight !== 0) {
    return tabbedHeaderHeight + coronaHeight;
  }
  return 0;
}

function getTopDesktopHeaderHeight() {
  return getClientHeight('.header-top-web [data-scrolling="1"]')[1];
}

function getTopHeaderHeight(isMobileViewport) {
  const verifyBarHeight = getClientHeight('.verify-bar')[1];
  const headerHeight = isMobileViewport
    ? getTopMobileHeaderHeight()
    : getTopDesktopHeaderHeight();
  return headerHeight + verifyBarHeight;
}

function scrollOpenInApp(direction) {
  const openInApp = getClientHeight('.open-in-app--top-banner-div')[0];
  if (openInApp === null) {
    return;
  }
  const SCROLL_CLASS = 'show_banner';
  if (direction === 'down') {
    openInApp.classList.add(SCROLL_CLASS);
  }
  if (direction === 'up') {
    openInApp.classList.remove(SCROLL_CLASS);
  }
}

function scrollHeader(transform) {
  const header = document.querySelector('header');
  if (header === null) {
    return;
  }
  const deviceHeader = header.firstElementChild;
  if (deviceHeader === null) {
    return;
  }
  deviceHeader.style.transform = `translate(${transform})`;
}

export function useHeaderScroll() {
  const lastScrollY = useRef(0);
  const didScroll = useRef(false);
  const isMobileViewport = useIsMobile();

  useEffect(() => {
    // scrolling has taken place
    function hasScrolled() {
      const bottomHeader = getClientHeight('[data-scrolling="2"]')[0];
      const goBackHeader = getClientHeight(
        '.header-top-mob .go-back-tab-top'
      )[0];

      if (bottomHeader === null && goBackHeader === null) {
        return;
      }

      const currentScrollY = window.scrollY;
      const topHeaderHeight = getTopHeaderHeight(isMobileViewport);
      let scrolled = false;
      // scrolling down
      if (currentScrollY - lastScrollY.current >= SCROLL_DOWN_DELTA) {
        scrollOpenInApp('down');
        scrollHeader(`0, -${topHeaderHeight}px`);
        scrolled = true;
      }
      if (lastScrollY.current - currentScrollY >= SCROLL_UP_DELTA) {
        scrollOpenInApp('up');
        scrollHeader('0, 0');
        scrolled = true;
      }
      if (scrolled) {
        lastScrollY.current = window.scrollY;
      }
    }

    function handleScroll() {
      didScroll.current = true;
      if (didScroll.current && 'requestAnimationFrame' in window) {
        window.requestAnimationFrame(() => {
          hasScrolled();
          didScroll.current = false;
        });
      }
    }
    window.addEventListener('scroll', handleScroll, false);
    return () => {
      window.removeEventListener('scroll', handleScroll, false);
    };
  });
}

export function useRouteChange() {
  const dispatch = useDispatch();
  const { currentPageForDiscussFeed } = useSelector(
    store => store.discussionReducer
  );
  const { location } = useSelector(store => store.router);
  const isMobileViewport = useIsMobile();

  useEffect(() => {
    // if we go / route from anywhere else and it was not a tab click, dont refresh contents
    // back button press, < on details header
    const isFeedRoute =
      location.pathname === '/' || location.pathname === '/home';
    if (isFeedRoute && currentPageForDiscussFeed > 0) {
      dispatch(hinderDiscussionUpdatesOnRouteChange());
    }
    pushMainContentDown(isMobileViewport);
  }, [location.pathname]);
}
