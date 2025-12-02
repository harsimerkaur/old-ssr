import React from 'react';
import LeftIcon from '../LeftIcon';
import RightIcon from '../RightIcon';
import '../../stylesheets/carouselleftrighticons.scss';

const CarouselLeftRightIcons = ({ direction = 'left', onClick = () => {} }) => (
  <div
    role="button"
    className="carousel-left-right-icons-wrapper"
    data-direction={direction}
    onClick={onClick}
  >
    {direction === 'left' ? <LeftIcon /> : <RightIcon />}
  </div>
);

export default CarouselLeftRightIcons;
