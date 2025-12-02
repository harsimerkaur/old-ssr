import React from 'react';
import Slider from 'react-slick';
import CarouselLeftArrow from './CarouselLeftArrow';
import CarouselRightArrow from './CarouselRightArrow';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../../componentcss/webcarousel.css';

const WebCarousel = ({
  slidesToShow = 1,
  slidesToScroll = 1,
  isInfinite = true,
  showDots = true,
  showArrows = true,
  sliderRef = null,
  swipeToSlide = true,
  extraSettings = {},
  children,
  swipe = true,
  touchMove = true,
  initialSlide = 0,
  // fade = false,
  speed = 500,
  className = '',
  autoplay = false,
  adaptiveHeight = false,
  beforeChange = () => {},
  autoplaySpeed = 3000,
}) => {
  const settings = {
    dots: showDots,
    arrow: showArrows,
    infinite: isInfinite,
    slidesToShow,
    slidesToScroll,
    swipeToSlide,
    swipe,
    touchMove,
    // fade,
    speed,
    prevArrow: showArrows ? <CarouselLeftArrow /> : null,
    nextArrow: showArrows ? <CarouselRightArrow /> : null,
    touchThreshold: 10,
    initialSlide: parseInt(initialSlide, 10),
    ...extraSettings,
    className,
    autoplay,
    adaptiveHeight,
    beforeChange,
    autoplaySpeed,
  };
  return (
    <Slider ref={sliderRef} {...settings}>
      {children}
    </Slider>
  );
};

export default WebCarousel;
