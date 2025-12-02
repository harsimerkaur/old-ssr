import React from 'react';
import '../../stylesheets/carouselheader.scss';

const defaultButtonProp = {
  text: '',
  action: '',
};

const CarouselHeader = ({
  title = '',
  subtitle = '',
  button = defaultButtonProp,
  onButtonClick = () => {},
}) => (
  <div className="carousel-header">
    <div className="carousel-header-left-side">
      {title.length > 0 && <div className="carousel-header-title">{title}</div>}
      {subtitle.length > 0 && (
        <div className="carousel-header-subtitle">{subtitle}</div>
      )}
    </div>

    {button.text.length > 0 && (
      <div className="carousel-header-right-side">
        <span
          role="button"
          onClick={() => onButtonClick(button.action, title, subtitle)}
        >
          {button.text}
        </span>
      </div>
    )}
  </div>
);

export default CarouselHeader;
