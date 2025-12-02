import React, { Fragment, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import SwipeableViews from 'react-swipeable-views';
import EachNews from './EachNews';
import PopulateDiscussionLoader from '../PopulateDiscussionLoader';
import ShortNewsAd from './ShortNewsAd';
import MoreInApp from '../Banners/MoreInApp';
import {
  useFetchShortNews,
  onReadMore,
  handleShareClick,
  useTrackIsMounted,
} from './helpers';
import { trackViewForItem, goBackHistory } from '../../actions/extras';
import { routingLinks } from '../../helpers/routing';
import '../../componentcss/shortnewsmobile.css';

const PLATFORM = 'mobile';
const appForNews = {};

const ShortNewsMobile = () => {
  const [isApp, setShowApp] = useState(false);
  const { hash } = useLocation();
  const { isLoading, data, loadMore } = useFetchShortNews(hash.split('/')[2]);
  const { OtpVerified } = useSelector(store => store.authenticationReducer);

  const dispatch = useDispatch();

  function handleIndexChange(index) {
    const dataAtIndex = data[index] || {};
    if (Object.keys(dataAtIndex).length > 0) {
      if (dataAtIndex.view_type === 'ad') {
        dispatch(
          trackViewForItem({
            id: dataAtIndex.advertisement.discussion_hash_id,
            viewType: 'discussion',
          })
        );
      }

      if (index === data.length - 2) {
        loadMore();
      }

      if (index === 2) {
        if (typeof appForNews[index] === 'undefined') {
          setShowApp(true);
          appForNews[index] = true;
        }
      }
    }
  }

  useTrackIsMounted(PLATFORM);

  if (isLoading && data.length === 0) {
    return <PopulateDiscussionLoader key="loader" />;
  }

  let swipeableCards = data.map(news => {
    if (news.view_type === 'short_news') {
      return (
        <EachNews
          key={news.feed_id}
          {...news}
          onReadMore={onReadMore}
          handleShareClick={e =>
            handleShareClick(e, news.short_news_id, PLATFORM)
          }
          clampDescription
          platform={PLATFORM}
        />
      );
    }
    if (news.view_type === 'ad') {
      const { returnedUrl, external } = routingLinks(
        news.advertisement.clicked_route
      );
      return (
        <ShortNewsAd
          key={news.feed_id}
          {...news.advertisement}
          clicked_route={returnedUrl}
          isExternal={external}
        />
      );
    }
    return null;
  });

  if (isLoading) {
    swipeableCards = [
      ...swipeableCards,
      <PopulateDiscussionLoader key="loader" />,
    ];
  }

  const WINDOW_HEIGHT = '100vh';

  return (
    <Fragment>
      <div className="top-back-header-btn visible-xs">
        <div
          role="button"
          className="arrow-left"
          onClick={() => dispatch(goBackHistory(OtpVerified ? '/home' : '/'))}
        />
      </div>
      <SwipeableViews
        axis="y"
        enableMouseEvents
        containerStyle={{ height: WINDOW_HEIGHT }}
        slideStyle={{ height: WINDOW_HEIGHT }}
        springConfig={{
          duration: '0.25s',
          easeFunction: 'ease',
          delay: '0s',
        }}
        disabled={isApp}
        onChangeIndex={handleIndexChange}
      >
        {swipeableCards}
      </SwipeableViews>
      {isApp && <MoreInApp hideMoreInApp={() => setShowApp(false)} />}
    </Fragment>
  );
};

export default ShortNewsMobile;
