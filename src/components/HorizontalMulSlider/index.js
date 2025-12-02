import React from 'react';
import Slider from 'react-slick';
import CarouselHeader from './CarouselHeader';
import CarouselLeftRightIcons from './CarouselLeftRightIcons';
import '../../stylesheets/horizontalmulslider.scss';

const HorizontalMulSlider = ({ headerData, startIndex, children }) => {
  const settings = {
    className: 'center',
    centerMode: true,
    infinite: true,
    centerPadding: children.length === 1 ? 0 : '5%',
    slidesToShow: 1,
    speed: 500,
    prevArrow: <CarouselLeftRightIcons direction="left" />,
    nextArrow: <CarouselLeftRightIcons direction="right" />,
    touchThreshold: 10,
    startIndex,
  };

  return (
    <div
      className="horizontal-multiple-slider-wrapper"
      data-childrencount={children.length}
    >
      <CarouselHeader {...headerData} />
      <div className="horizontal-multiple-slider">
        <Slider {...settings}>
          {children.map(ch => (
            <div className="horizontal-multiple-slider-child" key={ch}>
              {ch}
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default HorizontalMulSlider;
