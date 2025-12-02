import React from 'react';
import { useDispatch } from 'react-redux';
import { selectSponsoredDiscussion } from '../../actions/extras';
import {
  WHATSAPP_PREFIX,
  WHATSAPP_URL,
  WHATSAPP_QUERY,
} from '../../constants/AppConstants';
import '../../componentcss/shortnewsad.css';

const ShortNewsAd = ({
  image_url: imageUrl,
  discussion_hash_id: discussionHashId,
  clicked_route: clickedRoute,
  isExternal,
}) => {
  const dispatch = useDispatch();

  let routingRoute = clickedRoute;
  if (clickedRoute.startsWith(WHATSAPP_PREFIX)) {
    routingRoute = `${WHATSAPP_URL}${encodeURIComponent(
      clickedRoute.split(WHATSAPP_QUERY)[1]
    )}`;
  }

  function clicked() {
    dispatch(selectSponsoredDiscussion(discussionHashId));
  }

  return (
    <div className="short-news-ad">
      <a
        href={routingRoute}
        onClick={clicked}
        target={isExternal ? '_blank' : ''}
        rel="noopener noreferrer"
      >
        <img src={imageUrl} alt="short-news-ad" />
      </a>
    </div>
  );
};

export default ShortNewsAd;
