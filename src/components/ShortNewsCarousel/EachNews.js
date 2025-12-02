import React, { Fragment, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import NewsImageGallery from './NewsImageGallery';
import MultiShareMenu from './MultiShareMenu';
import OpenBook from '../icons/OpenBook';
import ClampLines from '../../helpers/ClampLines';
import { fireShortNewsView } from './helpers';
import { getDateMonthYearString } from '../../helpers/helperFunctions';
import { routingLinks } from '../../helpers/routing';
import useVisibility from '../helpers/trackVisibility';

const EachNews = ({
  media_list: mediaList,
  title,
  full_description: fullDescription,
  user,
  shared_on: sharedOn,
  action,
  share_info: shareInfo = {},
  short_news_id: shortNewsId,
  onReadMore = () => {},
  handleShareClick = () => {},
  clampDescription = true,
  platform = 'mobile',
}) => {
  const componentRef = useRef(null);
  const dispatch = useDispatch();
  function onVisibile() {
    fireShortNewsView(shortNewsId, dispatch);
  }
  useVisibility(componentRef, onVisibile);

  function openNews() {
    onReadMore(shortNewsId, platform);
  }

  const { returnedUrl } = routingLinks(action);

  return (
    <div className="each-short-news" ref={componentRef}>
      <NewsImageGallery mediaList={mediaList} />
      <div className="short-news-content">
        <div className="short-news-title">{title}</div>
        <div className="short-news-full-description">
          {clampDescription ? (
            <ClampLines
              id={shortNewsId.toString()}
              text={fullDescription}
              lines={4}
            />
          ) : (
            <Fragment>{fullDescription}</Fragment>
          )}
        </div>
        <div className="short-news-extras">
          {user.name.length > 0 && (
            <div className="short-news-curator">Curated by {user.name}</div>
          )}
          <div className="short-news-shared-on">
            Shared on {getDateMonthYearString(sharedOn)}
          </div>
        </div>
      </div>
      <div className="short-news-lower-region">
        <Link
          to={returnedUrl}
          className="short-news-action short-news-read-more"
          onClick={openNews}
        >
          <OpenBook />
          Read More
        </Link>
        {Object.keys(shareInfo).length > 0 && (
          <MultiShareMenu
            className="short-news-action short-news-share"
            handleShareClick={handleShareClick}
            {...shareInfo}
          />
        )}
      </div>
    </div>
  );
};

EachNews.defaultProps = {
  onReadMore: () => {},
};

export default EachNews;
