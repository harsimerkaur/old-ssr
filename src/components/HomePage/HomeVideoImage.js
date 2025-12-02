import React, { useState } from 'react';
import styled from 'styled-components';
import HomePageVideo from './HomePageVideo';
import { Mixpanel } from '../../mixpanel';

const ImageWrapper = styled.img`
  cursor: pointer;
`;

const HomeVideoImage = () => {
  const [showVideo, setShowVideo] = useState(false);

  function toggleVideo() {
    setShowVideo(true);
    Mixpanel.track('WebHomePageVideo', { action: 'click' });
  }

  if (showVideo) {
    // return <HomePageVideo />;
  }

  return (
    <ImageWrapper
      src="https://media.curofy.com/8e5e3be7168ab1046047ce2d751a3081.jpg"
      alt="How Curofy Works?"
      width="100%"
      onClick={toggleVideo}
    />
  );
};

export default HomeVideoImage;
