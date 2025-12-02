import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Loadable from 'react-loadable';
import NewsPageHelmet from './NewsPageHelmet';
import NewsCard from './NewsCard';
import CasesCarousel from '../CasesCarousel';
import AddNotificationCard from '../AddNotificationCard';
import SuggestedCases from '../SuggestedCases';
import MainFeedLoading from '../MainFeedLoading';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { getSEOUrl } from '../../helpers/helperFunctions';
import {
  handleDiscussionClick,
  mixpanelEvent,
  getKeysForNewsFromStore,
  useCalculateLoginPopupCreds,
} from './helpers';
import { getNewsDetails } from '../../actions/news';

const OpenInApp = Loadable({
  loader: () => import(/* webpackChunkName: "openinapp" */ '../OpenInApp'),
  loading: () => null,
  modules: ['../OpenInApp'],
  webpack: () => [require.resolveWeak('../OpenInApp')],
});

const LoginBanner = Loadable({
  loader: () => import(/* webpackChunkName: "loginbanner" */ '../LoginBanner'),
  loading: () => null,
  modules: ['../LoginBanner'],
  webpack: () => [require.resolveWeak('../LoginBanner')],
});

const LoginPopup = Loadable({
  loader: () =>
    import(/* webpackChunkName: "loginpopup" */ '../Onboarding/LoginPopup'),
  loading: () => null,
  modules: ['../Onboarding/LoginPopup'],
  webpack: () => [require.resolveWeak('../Onboarding/LoginPopup')],
});

const NewsPage = ({ match }) => {
  const dispatch = useDispatch();
  const newsIdFromURL = match.params.newsId.split('-')[0];
  const { newsDetails } = useSelector(store => store.newsReducer);
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const isMobileViewport = useIsMobile();

  const [newsInViewIndex, setNewsInView] = useState(0);
  const [nextNewsIndex, setNextNews] = useState(-1);
  const loginPopupCreds = useCalculateLoginPopupCreds();

  const { data: firstNews = {} } = getKeysForNewsFromStore(
    newsDetails,
    newsIdFromURL
  );

  const {
    suggested_news_ids: suggestedNewsIds = [],
    suggestions = {},
  } = firstNews;
  const { discussion_list: suggestedCases = [] } = suggestions;

  const viewedNewsId =
    newsInViewIndex === 0
      ? newsIdFromURL
      : suggestedNewsIds[newsInViewIndex - 1];
  const { data: currentViewed = {} } = getKeysForNewsFromStore(
    newsDetails,
    viewedNewsId
  );
  const isDataLoading = Object.keys(currentViewed).length === 0;

  useEffect(() => {
    const autoLoaded = nextNewsIndex === -1;
    const idToFetch = autoLoaded
      ? newsIdFromURL
      : suggestedNewsIds[nextNewsIndex];
    dispatch(getNewsDetails(idToFetch, 'client'));
    mixpanelEvent(idToFetch, autoLoaded);
  }, [nextNewsIndex]);

  useEffect(() => {
    if (isDataLoading) {
      return;
    }
    const newsUrl = `https://curofy.com/news/${currentViewed.id}`;
    // window.history.replaceState(
    //   null,
    //   null,
    //   document.URL.replace(
    //     window.location.pathname,
    //     `${newsUrl}-${getSEOUrl(currentViewed.title)}`
    //   )
    // );
  }, [isDataLoading, viewedNewsId]);

  function changeCurrentNewsInView(newNewsInView) {
    setNewsInView(newNewsInView);
  }

  function fetchNextNews() {
    if (nextNewsIndex < suggestedNewsIds.length - 1) {
      setNextNews(nextNewsIndex + 1);
    }
  }

  function getValidNewsToRender() {
    const newsIdsToConsider = [firstNews.id, ...suggestedNewsIds];
    return newsIdsToConsider
      .filter(
        a =>
          Object.prototype.hasOwnProperty.call(newsDetails, a) &&
          newsDetails[a].status.endsWith('_loaded')
      )
      .map(a => newsDetails[a].data);
  }

  function canShowLoginBanner() {
    return !OtpVerified && loginPopupCreds.length === 0 && isMobileViewport;
  }

  if (isDataLoading) {
    return <MainFeedLoading />;
  }

  return (
    <div>
      <NewsPageHelmet newsInView={currentViewed} />
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        {getValidNewsToRender().map((eachNews, index) => (
          <div key={eachNews.id}>
            <NewsCard
              news={eachNews}
              fetchNextNews={fetchNextNews}
              changeCurrentNewsInView={changeCurrentNewsInView}
              newsIndex={index}
              mixpanelEvent={mixpanelEvent}
            />
            {isMobileViewport && suggestedCases.length > 0 && (
              <CasesCarousel
                cases={suggestedCases}
                headerData={{
                  title: 'Cases that would interest you',
                }}
                handleDiscussionClick={discussionId =>
                  handleDiscussionClick(discussionId, currentViewed.id)
                }
                startIndex={index % suggestedCases.length}
                source="news"
              />
            )}
            {index < suggestedNewsIds.length && <div id="article_seperator" />}
            {index === 1 && (
              <div
                className="visible-xs nopadding"
                style={{ background: 'transparent', marginBottom: '52px' }}
              >
                <AddNotificationCard />
              </div>
            )}
          </div>
        ))}
      </div>

      {isMobileViewport === false && suggestedCases.length > 0 && (
        <div className="col-xs-12 col-sm-12 col-md-4 col-lg-4 discussion-suggested">
          <SuggestedCases
            suggestions={suggestedCases}
            discussionInViewId={newsIdFromURL}
            sourceType="news"
          />
        </div>
      )}

      {canShowLoginBanner() && <LoginBanner />}

      {isMobileViewport && (
        <OpenInApp
          full_description={currentViewed}
          bnc_open_app={currentViewed.bnc_open_app}
          share_info={currentViewed.share_info}
          type="news"
        />
      )}

      {suggestedNewsIds.length > 0 &&
        nextNewsIndex < suggestedNewsIds.length - 1 && (
          <MainFeedLoading showRightSide={isMobileViewport} />
        )}

      {loginPopupCreds.length > 0 && (
        <LoginPopup
          action="read this news"
          canClosePopup={false}
          howToLogin={loginPopupCreds.split(' ')}
          fbLoginText="Read Now"
        />
      )}
    </div>
  );
};

export default NewsPage;
