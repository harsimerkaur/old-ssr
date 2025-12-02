import React, { useState, useEffect, Fragment, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import DiscussionAdCard from './DiscussionsAdCard';
import { getAds, updateDiscussionViewedFromFeed } from '../actions/discussion';
import WebCarousel from './GalleryBox/WebCarousel';
import { AD_UI_TYPE } from '../constants/AppConstants';

const AdCarousel = ({
  carouselContainerClassName,
  AdUIType = AD_UI_TYPE.LARGE_IMAGE,
}) => {
  const dispatch = useDispatch();
  const { ads: discussionAds } = useSelector(store => store.discussionReducer);
  const sponsoredAdsRef = useRef([]);
  const [activeAdIndexInSlider, setActiveAdIndexInSlider] = useState(0);
  const [windowActive, setWindowActive] = useState(true);
  const [GSKAdInScroll, scrolledToGSKAd] = useState(false);
  const timestamp = Date.now();
  const [DCMPixelUrl, setDCMPixelUrl] = useState('');
  const [adCarousalInViewport, setAdCarousalInViewport] = useState(false);
  const [dcmAdLoadedDiscussionIds, setDCMAdsLoadedDiscussionIds] = useState([]);
  const location = useLocation();
  let prevIntersectionRatioOfAdCarousal = 0.0;
  let deviceIdentifier = '';
  const HandleVisibilityChangeEvent = () => {
    setWindowActive(!document.hidden);
  };

  useEffect(() => {
    if (window) {
      deviceIdentifier = localStorage.getItem('device_id');
    }
    dispatch(getAds());
    document.addEventListener('visibilitychange', HandleVisibilityChangeEvent);
    return () => {
      document.addEventListener(
        'visibilitychange',
        HandleVisibilityChangeEvent
      );
    };
  }, []);

  const handleDCMPixelUrl = url => {
    let dcmPixel = url;
    if (dcmPixel) {
      dcmPixel = dcmPixel.replace('ord=[timestamp]', `ord=${timestamp}`);
      dcmPixel = dcmPixel.replace('dc_rdid=', `dc_rdid=${deviceIdentifier}`);
    }
    return dcmPixel;
  };
  function handleAdCarousalIntersect(entries, observer) {
    entries.forEach(entry => {
      if (
        entry.isIntersecting &&
        entry.intersectionRatio > prevIntersectionRatioOfAdCarousal
      ) {
        setAdCarousalInViewport(true);
      } else {
        setAdCarousalInViewport(false);
        setDCMAdsLoadedDiscussionIds([]);
      }

      prevIntersectionRatioOfAdCarousal = entry.intersectionRatio;
    });
  }

  const intersectionObserverInitiation = (targetElementId, functionHandler) => {
    const options = {
      rootMargin: '0px',
      threshold: 1,
    };

    const observer = new IntersectionObserver(functionHandler, options);
    const target = document.getElementById(`${targetElementId}`);
    if (target) {
      observer.observe(target);
    }
  };

  // This is done to trigger the intersectionObserver in case there is only 1 ad in carousal
  // When there is single ad, activeAdInSlider does not change as beforeSlideChange function is not triggered
  // therefore function to call intersectionObserver is not called.
  useEffect(() => {
    setActiveAdIndexInSlider(-1);
    setActiveAdIndexInSlider(0);
  }, []);

  useEffect(() => {
    setDCMAdsLoadedDiscussionIds([]);
  }, [location]);

  useEffect(() => {
    if (discussionAds && discussionAds.length && activeAdIndexInSlider > -1) {
      sponsoredAdsRef.current = discussionAds;
      intersectionObserverInitiation(
        `ad-carousal-container-${discussionAds[activeAdIndexInSlider].discussion_id}`,
        handleAdCarousalIntersect
      );
    }
  }, [discussionAds, activeAdIndexInSlider]);

  const beforeSlideChange = (oldIndex, newIndex) => {
    // if (newIndex) {
    setActiveAdIndexInSlider(newIndex);
    const dcmPixelLink =
      discussionAds[newIndex].discussion_reference_link.startsWith('http') &&
      discussionAds[newIndex].discussion_reference_link;

    if (dcmPixelLink) {
      scrolledToGSKAd(dcmPixelLink);
      setDCMPixelUrl(handleDCMPixelUrl(dcmPixelLink));
    }
    // }
  };

  useEffect(() => {
    if (
      adCarousalInViewport &&
      windowActive &&
      activeAdIndexInSlider > -1 &&
      discussionAds &&
      discussionAds.length
    ) {
      dispatch(
        updateDiscussionViewedFromFeed({
          discussion_id: discussionAds[activeAdIndexInSlider].discussion_id,
        })
      );
    }
  }, [activeAdIndexInSlider, adCarousalInViewport]);

  const dcmPixelLoaded = () => {
    if (
      !dcmAdLoadedDiscussionIds.includes(
        discussionAds[activeAdIndexInSlider].discussion_id
      )
    ) {
      if (dcmAdLoadedDiscussionIds && dcmAdLoadedDiscussionIds.length) {
        setDCMAdsLoadedDiscussionIds([
          ...dcmAdLoadedDiscussionIds,
          discussionAds[activeAdIndexInSlider].discussion_id,
        ]);
      } else {
        setDCMAdsLoadedDiscussionIds([
          discussionAds[activeAdIndexInSlider].discussion_id,
        ]);
      }
    }
  };

  if (!discussionAds || (discussionAds && !discussionAds.length)) {
    return null;
  }
  return (
    <Fragment>
      <div
        className={`discussion-ads p-0 ${carouselContainerClassName}`}
        id={
          discussionAds[activeAdIndexInSlider]
            ? `ad-carousal-container-${discussionAds[activeAdIndexInSlider].discussion_id}`
            : ''
        }
      >
        {GSKAdInScroll &&
        DCMPixelUrl &&
        adCarousalInViewport &&
        discussionAds[activeAdIndexInSlider] &&
        !dcmAdLoadedDiscussionIds.includes(
          discussionAds[activeAdIndexInSlider].discussion_id
        ) ? (
          <img
            onLoad={dcmPixelLoaded}
            src={DCMPixelUrl}
            border=""
            height="1"
            width="1"
            alt="Advertisement"
          />
        ) : null}
        <WebCarousel
          initialSlide={0}
          showArrows={false}
          swipe
          touchMove
          autoplaySpeed={5000}
          speed={500}
          showDots={false}
          autoplay
          beforeChange={(oldIndex, newIndex) =>
            beforeSlideChange(oldIndex, newIndex)
          }
        >
          {discussionAds.map(ad => (
            <DiscussionAdCard ad={ad} adUIType={AdUIType} />
          ))}
        </WebCarousel>
      </div>
    </Fragment>
  );
};
export default AdCarousel;
