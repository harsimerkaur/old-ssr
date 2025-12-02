import React, { Fragment } from 'react';
import EachNews from './EachNews';
import PopulateDiscussionLoader from '../PopulateDiscussionLoader';
import {
  useFetchShortNews,
  onReadMore,
  handleShareClick,
  useTrackIsMounted,
  useScrollFetch,
} from './helpers';
import '../../componentcss/shortnewsweb.css';

const PLATFORM = 'desktop';

const ShortNewsWeb = () => {
  const { isLoading, data, loadMore, canFetch } = useFetchShortNews();

  useTrackIsMounted(PLATFORM);

  useScrollFetch(loadMore, canFetch, PLATFORM);

  return (
    <Fragment>
      {data.map(news => {
        if (news.view_type === 'short_news') {
          return (
            <EachNews
              key={news.short_news_id}
              {...news}
              onReadMore={onReadMore}
              handleShareClick={e =>
                handleShareClick(e, news.short_news_id, PLATFORM)
              }
              clampDescription={false}
              platform={PLATFORM}
            />
          );
        }
        return null;
      })}
      {isLoading && <PopulateDiscussionLoader />}
    </Fragment>
  );
};

export default ShortNewsWeb;
