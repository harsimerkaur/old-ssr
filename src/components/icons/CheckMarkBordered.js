import React from 'react';

function CheckMarkBordered(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="26"
      height="26"
      viewBox="0 0 26 26"
      {...props}
    >
      <g fill="none" fillRule="evenodd" transform="translate(1 1)">
        <circle cx="12" cy="12" r="12" stroke="#39CA74" />
        <path
          fill="#39CA74"
          d="M9.455 14.91l-3.341-3.134L5 12.821 9.455 17 19 8.045 17.886 7z"
        />
      </g>
    </svg>
  );
}

export default CheckMarkBordered;
