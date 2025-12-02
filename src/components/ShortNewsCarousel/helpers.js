import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { isInViewport } from '../../helpers/helperFunctions';
import { getShortNewsCarousel, emptyAction } from '../../actions/news';
import { trackViewForItem } from '../../actions/extras';
import { Mixpanel } from '../../mixpanel';

export function useFetchShortNews() {
  const dispatch = useDispatch();
  const { shortNewsCarousel: data, actionType } = useSelector(
    store => store.newsReducer
  );
  const [lastShortNewsId, setLastNewsId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [canFetch, setCanFetch] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    dispatch(getShortNewsCarousel(currentIndex, lastShortNewsId));
  }, [currentIndex]);

  useEffect(() => {
    if (actionType === 'FETCHED_NEWS_LIST') {
      setIsLoading(false);
      setCanFetch(true);
      dispatch(emptyAction());
    }
  }, [actionType]);

  function loadMore() {
    const lastNews = [...data].pop();
    setLastNewsId(lastNews.short_news_id);
    setCanFetch(false);
    setCurrentIndex(currentIndex + 1);
  }
  return { isLoading, data, currentIndex, loadMore, canFetch };
}

export function onReadMore(routingNewsId, platform = 'mobile') {
  Mixpanel.track('WebShortNews', {
    action: `${platform}_read_more`,
    short_news_id: routingNewsId,
  });
}

export function handleShareClick(e, routingNewsId, platform = 'mobile') {
  Mixpanel.track('WebShortNews', {
    action: `${platform}_share`,
    platform: e.target.dataset.platform,
    short_news_id: routingNewsId,
  });
}

export function useTrackIsMounted(platform = 'mobile') {
  useEffect(() => {
    Mixpanel.track('WebShortNews', {
      action: `${platform}_page_shown`,
    });
  }, []);
}

export function useScrollFetch(
  loadMoreShortNews,
  canFetch,
  platform = 'desktop'
) {
  function handleFetch() {
    const allShortNews = document.getElementsByClassName('each-short-news');
    if (allShortNews.length > 0) {
      const lastNewsDisplayed = allShortNews[allShortNews.length - 1];
      if (canFetch && isInViewport(lastNewsDisplayed)) {
        loadMoreShortNews();
        Mixpanel.track('WebShortNews', {
          action: `${platform}_scroll`,
        });
      }
    }
  }
  useEffect(() => {
    window.addEventListener('scroll', handleFetch);
    return () => {
      window.removeEventListener('scroll', handleFetch);
    };
  });
}

export function fireShortNewsView(shortNewsId, dispatch) {
  Mixpanel.track('WebShortNews', {
    action: 'mobile_swipe',
  });
  dispatch(trackViewForItem({ id: shortNewsId, viewType: 'news' }));
}
