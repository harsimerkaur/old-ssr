import React from 'react';
import SwipeableViews from 'react-swipeable-views';
import { autoPlay } from 'react-swipeable-views-utils';
import '../../componentcss/newsimagegallery.css';

const AutoPlaySwipeableViews = autoPlay(SwipeableViews);

const NewsImageGallery = ({ mediaList }) => (
  <div className="news-image-gallery">
    <AutoPlaySwipeableViews className="swipeable-views" enableMouseEvents>
      {mediaList.map(eachImage => (
        <div
          key={eachImage.id}
          className="image-in-gallery"
          style={{ backgroundImage: `url("${eachImage.resource_url}")` }}
        />
      ))}
    </AutoPlaySwipeableViews>
  </div>
);

export default NewsImageGallery;
