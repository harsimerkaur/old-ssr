import React from 'react';

const CrossIcon = ({ ...restProps }) => (
  <svg
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    x="0px"
    y="0px"
    viewBox="0 0 60 60"
    {...restProps}
  >
    <g id="X">
      <line
        id="_x5C_"
        fill="none"
        stroke="black"
        transform="translate(5, 5)"
        x1="5"
        y1="5"
        x2="50"
        y2="50"
      />
      <line
        id="_x2F_"
        fill="none"
        stroke="black"
        transform="translate(5, 5)"
        x1="5"
        y1="50"
        x2="50"
        y2="5"
      />
    </g>
  </svg>
);

export default CrossIcon;
