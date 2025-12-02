import React, { Fragment } from 'react';
import Loadable from 'react-loadable';
import { useIsMobile } from '../../actions/VerifyMobileAction';

const Placeholder = ({ height = 0 }) => {
  const isMobileViewport = useIsMobile();
  const MAX_HEIGHT = isMobileViewport ? 250 : 300;
  return <div style={{ height: `${height === 0 ? MAX_HEIGHT : height}px` }} />;
};

const GalleryBox = Loadable({
  loader: () => import(/* webpackChunkName: "gallerybox" */ '../GalleryBox'),
  loading: () => <Placeholder />,
  modules: ['../GalleryBox'],
  webpack: () => [require.resolveWeak('../GalleryBox')],
});

const VideoGallery = Loadable({
  loader: () => import(/* webpackChunkName: "videogallery" */ './VideoGallery'),
  loading: () => <Placeholder height={320} />,
  modules: ['./VideoGallery'],
  webpack: () => [require.resolveWeak('./VideoGallery')],
});

const PDFGallery = Loadable({
  loader: () => import(/* webpackChunkName: "pdfgallery" */ './PDFGallery'),
  loading: () => <Placeholder height={360} />,
  modules: ['./PDFGallery'],
  webpack: () => [require.resolveWeak('./PDFGallery')],
});

const DiscussionMedia = ({
  images = [],
  media = [],
  canGoFullScreen,
  shouldShowFullImage,
  togglePopup = () => {},
  videoPresent,
  pdfPresent,
  imagesCollage = true,
  preserveHeight = false,
  discussionId,
  sponsoredCardData = {},
}) => {
  function getGalleryBoxJSX(mediaToShow) {
    return (
      <GalleryBox
        images={mediaToShow}
        canGoFullScreen={canGoFullScreen}
        showLoginOverlay
        togglePopup={togglePopup}
        showFullImage={shouldShowFullImage}
        collage={imagesCollage}
        preserveHeight={preserveHeight}
        uId={discussionId}
        sponsoredCardData={sponsoredCardData}
      />
    );
  }

  function getMediaImages() {
    if (
      images.length === 0 &&
      media.length > 0 &&
      media[0].length > 0 &&
      media[0][0].format === 2
    ) {
      const mediaImage = media[0].map(x => ({ ...x, url: x.resource_url }));
      return getGalleryBoxJSX(mediaImage);
    }
    return null;
  }

  return (
    <Fragment>
      {videoPresent === false && images.length > 0 && getGalleryBoxJSX(images)}

      {getMediaImages()}

      {videoPresent && <VideoGallery media={media} />}

      {pdfPresent && <PDFGallery media={media} />}
    </Fragment>
  );
};

export default DiscussionMedia;
