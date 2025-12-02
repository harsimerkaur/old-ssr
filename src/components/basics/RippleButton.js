import React, { useState, useRef } from 'react';
import styled from 'styled-components';

const Button = styled.button`
  margin: 50px auto;
  border-radius: 25px;
  background-color: #009b86;
  display: inline-block;
  padding: 15px 50px;
  color: #fff;
  border: 0;
  outline: 0;
  text-align: center;
  position: relative;
  overflow: hidden;
`;

const RippleContainer = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`;

const RippleSpan = styled.span`
  position: absolute;
  transform: scale(0);
  opacity: 0.75;
  border-radius: 100%;
  background: #fff;
  animation: ripple 850ms;

  @keyframes ripple {
    to {
      opacity: 0;
      transform: scale(2);
    }
  }
`;

const RippleButton = ({
  children = null,
  classes = '',
  onClickHandler = () => {},
}) => {
  const [spanStyle, setStyle] = useState({});
  const [count, setCount] = useState(0);
  const targetElement = useRef(null);

  function showRipple(e) {
    const rippleContainer = e.currentTarget;
    const size = rippleContainer.offsetWidth;
    const pos = rippleContainer.getBoundingClientRect();
    const x = e.pageX - pos.x - size / 2;
    const y = e.pageY - pos.y - size / 2;
    const newSpanStyle = {
      top: y + 'px',
      left: x + 'px',
      height: size + 'px',
      width: size + 'px',
    };
    const newCount = count + 1;
    setStyle({
      ...spanStyle,
      [newCount]: newSpanStyle,
    });
    setCount(newCount);
  }

  function renderRippleSpan() {
    const spanArray = Object.keys(spanStyle);
    if (spanArray && spanArray.length > 0) {
      return spanArray.map((key, index) => {
        return (
          <RippleSpan
            key={`spanCount_${index}`}
            style={{ ...spanStyle[key] }}
          />
        );
      });
    }
  }

  function callCleanup(cleanup, delay) {
    return function() {
      const bounce = setTimeout(() => {
        cleanup();
      }, delay);
      clearTimeout(bounce);
    };
  }

  function cleanup() {
    setStyle({});
    setCount(0);
  }

  function hideRipple() {
    callCleanup(cleanup, 2000);
  }

  return (
    <Button ref={targetElement} className={classes} onClick={onClickHandler}>
      {children}
      <RippleContainer
        className="ripple-container"
        onMouseDown={showRipple}
        onMouseUp={hideRipple}
      >
        {renderRippleSpan()}
      </RippleContainer>
    </Button>
  );
};

export default RippleButton;
