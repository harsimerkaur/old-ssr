import { useRef, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import { goBackHistory } from '../../actions/extras';
import {
  HASH_VALUE_FOR_GALLERY,
  hasIntersectionObserver,
} from '../../constants/AppConstants';
import { fixPage } from '../../helpers/helperFunctions';

function calculateInitialFullScreen(canGoFullScreen, postId) {
  return (
    canGoFullScreen &&
    typeof window !== 'undefined' &&
    window.location.hash.endsWith(`${HASH_VALUE_FOR_GALLERY}${postId}`)
  );
}

function handleFullOrNormalScreen(isGoingFullScreen, pushHistory) {
  fixPage(isGoingFullScreen);
  pushHistory(isGoingFullScreen);
}

/**
 * Hook to toggle isFullScreen value
 * and make changes to url to detect
 * is image is opened in fullcreen mode.
 * id parameter is to handle the case
 * when we have multiple child galleryBox component
 * Then isFullScreen will be updated only when
 * post id is matched in url hash.
 * @param {*} canGoFullScreen: boolean
 * @param {*} id: number, ID of associated discussion, comment etc
 */
export function useFullScreen(canGoFullScreen, id) {
  let postId = id;
  if (typeof postId === 'undefined') {
    postId = '';
  }
  const {
    location: { hash, pathname },
  } = useSelector(store => store.router);
  const dispatch = useDispatch();

  function pushHistory(isPush) {
    const replacedPath = pathname.endsWith('/')
      ? pathname.substring(0, pathname.length - 1)
      : pathname;
    if (isPush) {
      dispatch(push(`${replacedPath}${HASH_VALUE_FOR_GALLERY}${postId}`));
    } else {
      dispatch(goBackHistory(replacedPath));
    }
  }
  const [isFullScreen, setIsFullScreen] = useState(
    calculateInitialFullScreen(canGoFullScreen)
  );
  const didMountRef = useRef(false);
  function handleFullScreen(isGoingFullScreen) {
    handleFullOrNormalScreen(isGoingFullScreen, pushHistory);
    setIsFullScreen(isGoingFullScreen);
  }
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    if (hash.endsWith(`${HASH_VALUE_FOR_GALLERY}${postId}`)) {
      setIsFullScreen(true);
    } else {
      setIsFullScreen(false);
    }
  }, [hash]);
  return [isFullScreen, handleFullScreen];
}

export function useComponentRefs() {
  const galleryRef = useRef(null);
  const slider1Ref = useRef(null);
  const slider2Ref = useRef(null);
  const [nav1, setNav1] = useState(null);
  const [nav2, setNav2] = useState(null);
  useEffect(() => {
    setNav1(slider1Ref.current);
    setNav2(slider2Ref.current);
  }, []);
  return [galleryRef, slider1Ref, slider2Ref, nav1, nav2];
}

function getAllImagesInGallery(galleryRef) {
  if (galleryRef.current === null) {
    return [];
  }
  return [...galleryRef.current.querySelectorAll('.lazy-image')];
}

function preloadImage(image, preserveHeight) {
  const clonedImage = image;
  const { src } = clonedImage.dataset;
  if (!src) {
    return;
  }
  const img = new Image();
  img.src = src;
  img.onload = () => {
    clonedImage.classList.remove('lazy-image');
    clonedImage.style.backgroundImage = preserveHeight
      ? 'unset !important'
      : `url("${img.src}")`;
    clonedImage.style.filter = 'blur(0px)';
    clonedImage.style.transition = 'filter ease-in 0.6s';
  };
}

export function useLazyLoading(galleryRef, preserveHeight = false) {
  let observer;

  function onIntersection(entries) {
    // Loop through the entries
    entries.forEach(entry => {
      // Are we in viewport?
      /*
      Sometimes intersectionRatio is 0 for valid elements. So better to use isIntersecting property as OR.
      Reference: https://davidwalsh.name/intersection-observers
      */
      if (entry.isIntersecting || entry.intersectionRatio > 0) {
        const allImages = getAllImagesInGallery(galleryRef);
        allImages.forEach(img => {
          preloadImage(img, preserveHeight);
        });
        // Stop watching and load the image
        observer.unobserve(entry.target);
      }
    });
  }

  function intersectionStuff() {
    const allImages = getAllImagesInGallery(galleryRef);
    const firstImage = allImages[0];
    const config = {
      // If the image gets within 100px in the Y axis, start the download.
      rootMargin: '100px 0px 0px 0px',
    };
    observer = new IntersectionObserver(onIntersection, config);
    observer.observe(firstImage);
    allImages.forEach(image => {
      const clonedImage = image;
      clonedImage.style.filter = 'blur(5px)';
    });
  }
  useEffect(() => {
    if (!hasIntersectionObserver) {
      return;
    }
    intersectionStuff();
  }, []);
}

export function useImageChanging(images, canGoFullScreen, galleryRef) {
  const prevImages = useRef(null);
  useEffect(() => {
    if (!hasIntersectionObserver) {
      return;
    }
    // only for the first render
    if (prevImages.current === null) {
      prevImages.current = images;
      return;
    }
    if (
      canGoFullScreen &&
      images.length > 0 &&
      images[0].url !== prevImages.current[0].url
    ) {
      getAllImagesInGallery(galleryRef).forEach(preloadImage);
    }
  }, [images]);
}

export function useShowLoginOverlay(showLoginOverlay) {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const [shouldShowLoginOverlay, setShowLoginOverlay] = useState(
    showLoginOverlay && !OtpVerified
  );
  useEffect(() => {
    if (OtpVerified) {
      setShowLoginOverlay(false);
    }
  }, [OtpVerified]);
  return shouldShowLoginOverlay;
}
