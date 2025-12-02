import React from 'react';
import RightIcon from '../RightIcon';

const CarouselRightArrow = ({ className, style, onClick = () => {} }) => {
  function clickRegister(e) {
    e.stopPropagation();
    onClick(e);
  }
  const arrowClassName = `web-carousel-right-arrow ${className}`;
  return (
    <div
      role="button"
      className={arrowClassName}
      style={style}
      onClick={clickRegister}
    >
      <RightIcon />
    </div>
  );
};

export default CarouselRightArrow;
