import React, { Fragment } from 'react';
import Loadable from 'react-loadable';
import { useIsMobile } from '../../actions/VerifyMobileAction';

const Placeholder = ({ height = 0 }) => {
  const isMobileViewport = useIsMobile();
  const MAX_HEIGHT = isMobileViewport ? 250 : 300;
  return <div style={{ height: `${height === 0 ? MAX_HEIGHT : height}px` }} />;
};

const DiscussionMedia = ({ images = [] }) => {
  return (
    <Fragment>
      <div class="discussion-img-carousal-container">
        {images.map(img => {})}
        <div class="imag"></div>
      </div>
    </Fragment>
  );
};

export default DiscussionMedia;
