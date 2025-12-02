import React from 'react';
import { Link } from 'react-router-dom';
import Loadable from 'react-loadable';
import ClampLines from '../../helpers/ClampLines';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import '../../stylesheets/carouselitem.scss';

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

const defaultObjectValue = {
  name: '',
  value: 0,
};

const CarouselItem = ({
  carouselId = '',
  carouselLink = '',
  carouselImages = [],
  carouselDescription = '',
  carouselAuthor = '',
  leftObject = defaultObjectValue,
  rightObject = defaultObjectValue,
  handleItemClick = () => {},
  source = 'direct',
}) => {
  const isMobileViewport = useIsMobile();
  return (
    <Link
      to={{
        pathname: carouselLink,
        state: { source },
      }}
      onClick={() => handleItemClick(carouselId)}
      className="carousel-item"
    >
      {carouselImages.length > 0 ? (
        <GalleryBox
          canGoFullScreen={false}
          images={[carouselImages[0]]}
          maxGalleryHeight={isMobileViewport ? 150 : 250}
        />
      ) : (
        <div className="carousel-no-image" />
      )}
      <div className="carousel-content">
        <ClampLines
          id={carouselId.toString()}
          text={carouselDescription}
          className="carousel-text"
        />
        <div className="carousel-dr-name">{carouselAuthor}</div>
        <div className="carousel-likes-answers">
          {leftObject.value > 0 && (
            <div className="carousel-likes">
              {leftObject.value} {leftObject.name}
              {leftObject.value > 1 && 's'}
            </div>
          )}
          {rightObject.value > 0 && (
            <div className="carousel-answers">
              {rightObject.value} {rightObject.name}
              {rightObject.value > 1 && 's'}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default CarouselItem;
