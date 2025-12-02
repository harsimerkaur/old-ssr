import React from 'react';
import LeftIcon from '../LeftIcon';

const CarouselLeftArrow = ({ className, style, onClick = () => {} }) => {
  function clickRegister(e) {
    e.stopPropagation();
    onClick(e);
  }
  const arrowClassName = `web-carousel-left-arrow ${className}`;
  return (
    <div
      role="button"
      className={arrowClassName}
      style={style}
      onClick={clickRegister}
    >
      <LeftIcon />
    </div>
  );
};

export default CarouselLeftArrow;
