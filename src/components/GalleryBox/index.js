import React, { useState, Fragment, useEffect, useRef } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import classnames from 'classnames';
import PrismaZoom from 'react-prismazoom';
import WebCarousel from './WebCarousel';
import LeftArrowIcon from '../icons/LeftArrowIcon';
import {
  useFullScreen,
  useComponentRefs,
  useLazyLoading,
  useImageChanging,
  useShowLoginOverlay,
} from './helpers';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { hasIntersectionObserver } from '../../constants/AppConstants';
import '../../componentcss/gallery_box.css';
import ConditionalWrapper from '../ConditionalWrapper';
import { routingLinks } from '../../helpers/routing';
import { sponsoredClickAction } from '../../actions/discussion';

const GalleryBox = ({
  canGoFullScreen = true,
  togglePopup = () => {},
  showLoginOverlay = false,
  images = [],
  maxGalleryWidth = 0,
  maxGalleryHeight = 0,
  showFullImage = false,
  collage = true,
  preserveHeight = false,
  uId = '',
  sponsoredCardData = {
    buttonId: '',
    selectedState: '',
    discussionId: '',
    actionUrl: '',
  },
}) => {
  const isMobileViewport = useIsMobile();
  let maxWidth = 0;
  if (maxGalleryWidth > 0) {
    maxWidth = maxGalleryWidth;
  } else {
    const windowWidthAssumed =
      typeof window === 'undefined' ? 700 : window.innerWidth;
    maxWidth = isMobileViewport ? windowWidthAssumed : 600;
  }

  let maxPossibleHeight = 0;
  if (preserveHeight) {
    maxPossibleHeight = '';
  } else if (maxGalleryWidth > 0) {
    maxPossibleHeight = maxGalleryHeight;
  } else {
    maxPossibleHeight = isMobileViewport ? 250 : 300;
  }

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullScreen, handleFullScreen] = useFullScreen(canGoFullScreen, uId);
  const [galleryRef, slider1Ref, slider2Ref, nav1, nav2] = useComponentRefs();
  const shouldShowLoginOverlay = useShowLoginOverlay(showLoginOverlay);
  const prismaZoom = useRef();
  const [zooming, setZooming] = useState(1); // Used to check if is zoomed, zooming === 1 when image is not zoomed.
  const { CROSS_PLUS_URL } = process.env;
  const history = useHistory();
  const dispatch = useDispatch();
  const { encryptedUserDetails } = useSelector(
    store => store.authenticationReducer
  );
  const onZoomChange = zoom => {
    setZooming(zoom);
  };
  useLazyLoading(galleryRef, preserveHeight);
  useImageChanging(images, canGoFullScreen, galleryRef);

  function handleKeyboardPress(e) {
    if (isFullScreen && zooming === 1) {
      switch (e.key) {
        case 'Right':
        case 'ArrowRight':
        case 'UIKeyInputRightArrow':
          slider1Ref.current.slickNext();
          break;
        case 'Left':
        case 'ArrowLeft':
        case 'UIKeyInputLeftArrow':
          slider1Ref.current.slickPrev();
          break;
        case 'Escape':
          handleFullScreen(false);
          break;
        default:
          break;
      }
    }
  }

  function handleOverlayLoginClick(e) {
    e.stopPropagation();
    e.preventDefault();
    // togglePopup('view the image');
    window.location = `${CROSS_PLUS_URL}?ref=old-curofy`;
  }

  function calculateStylesForImage(image, isFullScreenStyle) {
    let styles = {
      backgroundSize: 'contain',
    };
    if (showFullImage || isFullScreenStyle) {
      return styles;
    }
    const { height, width } = image;
    const newHeight = (height * maxWidth) / width;

    if (newHeight > maxPossibleHeight) {
      styles = {
        backgroundSize: 'cover',
      };
    }
    return styles;
  }

  function getHistoryButtons() {
    const selector = isFullScreen
      ? galleryRef.current.nextElementSibling
      : galleryRef.current;
    return [...selector.querySelectorAll('.slick-dots button')];
  }

  function goFullOrNormalScreen(e, checkIsMobileViewPort = false) {
    if (checkIsMobileViewPort && isMobileViewport) {
      return;
    }
    setZooming(1);
    if (canGoFullScreen && !shouldShowLoginOverlay) {
      const allHistoryButtons = getHistoryButtons();
      if (allHistoryButtons.filter(x => x === e.target).length > 0) {
        return;
      }
      handleFullScreen(!isFullScreen);
    }
  }

  function openCollageImage(e, imageIndex) {
    if (slider1Ref && slider1Ref.current) {
      slider1Ref.current.slickGoTo(imageIndex);
    }
    goFullOrNormalScreen(e);
  }

  useEffect(() => {
    if (prismaZoom && prismaZoom.current) {
      prismaZoom.current.reset();
    }
  }, [currentSlide]);

  function getTextForCounter() {
    return `${currentSlide + 1} of ${images.length}`;
  }

  function getFullScreeImageJSX(eachImage) {
    if (isMobileViewport) {
      return (
        <PrismaZoom
          className="prisma-container"
          ref={prismaZoom}
          onZoomChange={onZoomChange}
        >
          <img
            className="carousel-img"
            alt={eachImage.url}
            src={eachImage.url}
          />
        </PrismaZoom>
      );
    }
    return (
      <img
        className="carousel-img desktop-img"
        alt={eachImage.url}
        src={eachImage.url}
      />
    );
  }

  function getImageJSX(eachImage) {
    return (
      <img className="carousel-img" alt={eachImage.url} src={eachImage.url} />
    );
  }

  function getEachImageInCarousel(eachImage, isFullScreenStyle) {
    const waitForImageLoad = isFullScreenStyle
      ? false
      : hasIntersectionObserver;
    const imageContainerProperties = waitForImageLoad
      ? {
          'data-src': eachImage.url,
        }
      : {};
    const backgroundImageStyle = waitForImageLoad
      ? {
          backgroundImage: `url(https://media.curofy.com/34a24e45a181857cb61450c5cb3bb91f.jpg)`, // Default image thumb
        }
      : {
          backgroundImage: preserveHeight
            ? 'unset !important'
            : `url(${eachImage.url})`,
        };
    let styleProperties = {
      ...calculateStylesForImage(eachImage, isFullScreenStyle),
    };
    if (!isFullScreenStyle) {
      styleProperties = { ...styleProperties, ...backgroundImageStyle };
    }
    return (
      <div
        key={eachImage.url}
        className={classnames({
          'gallery-box-image-wrapper': true,
          'gallery-box-image-wrapper-zooming': zooming > 1,
          'gallery-box-wrapper-single-img': images.length === 1,
        })}
      >
        <div
          className={classnames({
            'gallery-box-image-container': true,
            'lazy-image': true,
            'gallery-box-img-container-fullscreen': isFullScreenStyle,
            'gallery-box-img-container-not-fullscreen': !isFullScreenStyle,
            'gallery-box-img-fullscreen-zoom': isFullScreenStyle && zooming > 1,
            'gallery-box-img-preserve-height': preserveHeight,
          })}
          style={styleProperties}
          {...imageContainerProperties}
        >
          {isFullScreenStyle && getFullScreeImageJSX(eachImage)}
          {!isFullScreenStyle && preserveHeight && getImageJSX(eachImage)}
        </div>
      </div>
    );
  }

  const updateCurrentSlide = current => {
    setCurrentSlide(current);
    if (prismaZoom && prismaZoom.current) {
      prismaZoom.current.reset();
    }
  };

  function getChildElements(isFullScreenStyle, sliderIndex) {
    let a = [];
    if (sliderIndex === 1) {
      a = [slider1Ref, nav2];
    } else {
      a = [slider2Ref, nav1];
    }
    const extraSettings = {
      afterChange: current => updateCurrentSlide(current),
      asNavFor: a[1],
    };
    const carouselRef = a[0];
    return (
      <WebCarousel
        className={preserveHeight ? 'equalize-height' : ''}
        initialSlide={currentSlide}
        showArrows={!(isMobileViewport && zooming > 1)}
        swipe={zooming === 1}
        touchMove={zooming === 1}
        sliderRef={carouselRef}
        speed={collage ? 1 : 200} // Keeping speed of slide transition less to mitigate slide movement when clicking on specific image in collage.
        extraSettings={extraSettings}
      >
        {images.map(eachImage =>
          getEachImageInCarousel(eachImage, isFullScreenStyle)
        )}
      </WebCarousel>
    );
  }

  function getEachImageInCollage(
    eachImage,
    wrapperStyle,
    overlayCount = 0,
    imageIndex
  ) {
    const imageContainerProperties = hasIntersectionObserver
      ? {
          'data-src': eachImage.url,
        }
      : {};
    const backgroundImageStyle = hasIntersectionObserver
      ? {
          backgroundImage: `url(https://media.curofy.com/34a24e45a181857cb61450c5cb3bb91f.jpg)`, // Default image thumb
        }
      : {
          backgroundImage: preserveHeight
            ? 'unset !important'
            : `url(${eachImage.url})`,
        };
    const styleProperties = {
      ...backgroundImageStyle,
    };
    const imageWrapperStyle = {
      ...wrapperStyle,
      padding: '2px',
    };

    return (
      <div
        key={eachImage.url}
        className="gallery-box-image-wrapper "
        style={imageWrapperStyle}
      >
        {overlayCount > 0 ? (
          <div className="count-overlay">+{overlayCount}</div>
        ) : (
          ''
        )}
        <div
          role="link"
          onClick={event => openCollageImage(event, imageIndex)}
          className="gallery-box-image-container collage-image lazy-image"
          style={styleProperties}
          {...imageContainerProperties}
        />
      </div>
    );
  }
  function getCollageImage() {
    const firstImage = images[0];
    const containerStyle = {
      height: '100%',
      width: '100%',
    };

    let mode;
    if (firstImage.height < firstImage.width) {
      mode = 'HORIZONTAL';
    } else {
      mode = 'VERTICAL';
    }

    let firstImageStyle;
    if (mode === 'VERTICAL') {
      firstImageStyle = {
        height: '100%',
        width: '50%',
        float: 'left',
      };
    } else {
      firstImageStyle = {
        height: '50%',
        width: '100%',
      };
    }

    if (images.length === 1) {
      return (
        <div style={containerStyle}>
          {getEachImageInCollage(
            firstImage,
            {
              width: '100%',
              height: '100%',
            },
            0,
            0
          )}
        </div>
      );
    }
    if (images.length === 2) {
      const secondImage = images[1];
      const style = {
        width: mode === 'HORIZONTAL' ? '100%' : `${100 / images.length}%`,
        height: mode === 'VERTICAL' ? '100%' : `${100 / images.length}%`,
        float: 'left',
      };
      return (
        <div style={containerStyle}>
          {getEachImageInCollage(firstImage, firstImageStyle, 0, 0)}
          {getEachImageInCollage(secondImage, style, 0, 1)}
        </div>
      );
    }

    return (
      <div style={containerStyle}>
        {images.map((image, index) => {
          const length = Math.min(images.length, 4);
          const style = {
            width:
              mode === 'HORIZONTAL'
                ? `${(100 / (length - 1)).toFixed(2)}%`
                : '50%',
            height:
              mode === 'VERTICAL'
                ? `${(100 / (length - 1)).toFixed(2)}%`
                : '50%',
            float: 'left',
          };
          if (index === 0) {
            return getEachImageInCollage(image, firstImageStyle, 0, index);
          }
          if (index === 3) {
            return getEachImageInCollage(
              image,
              style,
              images.length - 4,
              index
            );
          }
          if (index > 3) {
            return;
          }
          return getEachImageInCollage(image, style, 0, index);
        })}
      </div>
    );
  }

  if (images.length === 0) {
    return null;
  }
  const blackBackground = {
    backgroundColor: 'rgba(0, 0, 0, 0.68)',
  };

  const modifySponsoredCardRedirectionURL = url => {
    let newURL = url;
    if (url.includes('?')) {
      newURL = `${url}&u=${encryptedUserDetails}`;
    } else {
      newURL = `${url}?u=${encryptedUserDetails}`;
    }
    return newURL;
  };

  const handleSponsorCardClick = e => {
    let deviceIdentifier = '';
    if (window) {
      deviceIdentifier = localStorage.getItem('device_id');
    }
    if (sponsoredCardData.actionUrl) {
      const { returnedUrl, external } = routingLinks(
        sponsoredCardData.actionUrl
      );
      if (!collage) {
        if (external) {
          if (sponsoredCardData.discussionReferenceLink) {
            let newReturnedUrl = returnedUrl.replace(
              'dc_rdid=',
              `dc_rdid${deviceIdentifier}`
            );
            if (sponsoredCardData.discussionReferenceLink === 'docflix') {
              newReturnedUrl = modifySponsoredCardRedirectionURL(
                newReturnedUrl
              );
            }
            window.open(newReturnedUrl);
          } else {
            window.open(returnedUrl);
          }
        } else {
          history.push(returnedUrl);
        }
        dispatch(
          sponsoredClickAction({
            discussion_id: sponsoredCardData.discussionId,
            button_id: sponsoredCardData.buttonId,
            state: sponsoredCardData.selectedState,
          })
        );
      }
    } else {
      e.stopPropagation();
    }
  };

  return (
    <Fragment>
      <div
        ref={galleryRef}
        role="link"
        tabIndex="0"
        style={
          collage
            ? { height: maxPossibleHeight }
            : { ...blackBackground, height: maxPossibleHeight }
        }
        className={`gallery-box-carousel-false ${
          shouldShowLoginOverlay ? 'overlay-success' : ''
        }`}
        onClick={
          !collage && !sponsoredCardData.actionUrl
            ? goFullOrNormalScreen
            : handleSponsorCardClick
        }
        onKeyUp={handleKeyboardPress}
      >
        {collage ? getCollageImage() : getChildElements(false, 1)}
        <div className="login-gallery-overlay">
          Unlock the image
          <button type="button" onClick={handleOverlayLoginClick}>
            Login to Curofy
          </button>
        </div>
      </div>
      {canGoFullScreen && (
        <div
          role="button"
          tabIndex="0"
          className="gallery-box-carousel-true"
          onClick={event => goFullOrNormalScreen(event, true)}
          onKeyUp={handleKeyboardPress}
          style={{ height: maxPossibleHeight }}
          data-visibility={isFullScreen}
        >
          <span className="gallery-box-counter">{getTextForCounter()}</span>
          <button
            type="button"
            className="gallery-box-go-back-button"
            onClick={goFullOrNormalScreen}
          >
            <LeftArrowIcon />
          </button>
          {getChildElements(true, collage ? 1 : 2)}
        </div>
      )}
    </Fragment>
  );
};

export default GalleryBox;
