import React from 'react';

function CheckMarkFilled(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      {...props}
    >
      <g fill="none" fillRule="evenodd">
        <circle cx="12" cy="12" r="12" fill="#39CA74" />
        <path
          fill="#FFF"
          d="M9.455 14.91l-3.341-3.134L5 12.821 9.455 17 19 8.045 17.886 7z"
        />
      </g>
    </svg>
  );
}

export default CheckMarkFilled;
