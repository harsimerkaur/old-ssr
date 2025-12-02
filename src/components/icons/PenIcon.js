import React from 'react';

function PenIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="17"
      height="17"
      viewBox="0 0 17 17"
      {...props}
    >
      <g fill="none" fillRule="evenodd">
        <path
          fill="#009B86"
          stroke="#009B86"
          d="M6.5 14.5l9.117-9.55a2.06 2.06 0 00-.03-2.863l-.674-.674a1.944 1.944 0 00-2.796.036L3 11l-1.83 5.031c-.094.26.039.393.299.298L6.5 14.5z"
        />
        <path stroke="#FFF" d="M12 1.5L15.5 5M3 10.5L6.5 14" />
      </g>
    </svg>
  );
}

export default PenIcon;
