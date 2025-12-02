import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Loadable from 'react-loadable';
import AddNotificationPopup from './AddNotificationPopup';
import PageFooter from './PageFooter';
import { useIsMobile, useIsBot } from '../actions/VerifyMobileAction';
import { redirectUser } from '../actions/authentication';
import { useMainComponentMargin } from '../helpers/appHooks';
import '../stylesheets/maincomponent.scss';
import AddToHome from './AddToHome';

const UserProfile = Loadable({
  loader: () => import(/* webpackChunkName: "userprofile" */ './UserProfile'),
  loading: () => null,
  modules: ['./UserProfile'],
  webpack: () => [require.resolveWeak('./UserProfile')],
});

const Header = Loadable({
  loader: () => import(/* webpackChunkName: "header" */ './Header'),
  loading: () => null,
  modules: ['./Header'],
  webpack: () => [require.resolveWeak('./Header')],
});

const MainComponent = ({
  isPremiumContent = false,
  renderHeaderDesktop = true,
  renderHeaderMobile = true,
  renderFooter = false,
  renderSideProfile = true,
  renderNotification = true,
  renderSearchOnHeader = true,
  hideHeader = false,
  hideAddToHomePopup = false,
  component: Component,
  ...restProps
}) => {
  const { OtpVerified, RGFeed } = useSelector(
    store => store.authenticationReducer
  );
  // feedOpenedFromWeb & isOpenedFromWeb is set to false only for
  // webview, use these booleans to show/hide add to home popup.
  const { feedOpenedFromWeb } = useSelector(store => store.discussionReducer);
  const { isOpenedFromWeb } = useSelector(store => store.quizReducer);
  const { location } = useSelector(store => store.router);
  const dispatch = useDispatch();
  const isMobileViewport = useIsMobile();
  const isBotRequest = useIsBot();
  const marginTop = useMainComponentMargin();
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isAnswerDiscussion =
        location.pathname.startsWith('/discussion') &&
        window.location.hash !== '';
      if (!isAnswerDiscussion) {
        window.scrollTo(0, 0);
      }
    }
  }, [location.pathname]);

  function getMainComponent() {
    if (isPremiumContent) {
      if (OtpVerified) {
        return <Component {...restProps} />;
      }
      dispatch(redirectUser());
      // return null; // TODO: Remove after testing on prod.
    }
    return <Component {...restProps} />;
  }

  function getAddNotificationPopup() {
    let shouldRender = false;
    if (RGFeed === false && !isBotRequest) {
      shouldRender = Component === null ? true : renderNotification;
    }
    return shouldRender ? <AddNotificationPopup /> : null;
  }

  function getHeader() {
    if (RGFeed) {
      return null;
    }
    if (isMobileViewport) {
      return renderHeaderMobile ? (
        <Header renderSearchOnHeader={renderSearchOnHeader} />
      ) : null;
    }
    return renderHeaderDesktop ? (
      <Header renderSearchOnHeader={renderSearchOnHeader} />
    ) : null;
  }

  const HeaderComponent = getHeader();
  const mainStyle = { marginTop: HeaderComponent ? marginTop : 0 };

  return (
    <div className="container-fluid-cover">
      {getAddNotificationPopup()}
      {!hideHeader && HeaderComponent}
      <main
        className="full-page"
        data-side-profile={renderSideProfile}
        style={mainStyle}
      >
        {!isMobileViewport && !RGFeed && renderSideProfile && <UserProfile />}
        {getMainComponent()}
        {feedOpenedFromWeb && isOpenedFromWeb && !hideAddToHomePopup ? (
          <AddToHome />
        ) : null}
      </main>
      {renderFooter && <PageFooter />}
    </div>
  );
};

export default MainComponent;
