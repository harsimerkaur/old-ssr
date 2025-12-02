import React from 'react';

const FollowIcon = props => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="72"
    height="32"
    viewBox="0 0 72 32"
    {...props}
  >
    <g fill="none" fillRule="evenodd">
      <rect width="71" height="31" x="0.5" y="0.5" stroke="#C78283" rx="4" />
      <text
        fill="#C78283"
        fontFamily="ProximaNova-Semibold, Proxima Nova"
        fontSize="12"
        fontWeight="500"
      >
        <tspan x="30" y="20">
          Follow
        </tspan>
      </text>
      <path
        d="M8.92 19.165a1.666 1.666 0 1 0 0 3.333h7.325a1.666 1.666 0 1 0 0-3.333h-.447c-.936.646-2.05 1-3.215 1a5.644 5.644 0 0 1-3.215-1H8.92zm.776-1c.794.627 1.797 1 2.887 1s2.092-.373 2.886-1h.776a2.666 2.666 0 1 1 0 5.333H8.92a2.666 2.666 0 1 1 0-5.333h.776zm2.887-1.6c1.427 0 2.999-2.15 2.999-4.066a3 3 0 1 0-5.999 0c0 1.916 1.572 4.067 3 4.067zm0 1c-2.21 0-4-2.857-4-5.066a4 4 0 0 1 7.999 0c0 2.21-1.79 5.067-4 5.067zM21.081 15.444H18.69a.61.61 0 0 1 0-1.223h2.391V11.83a.61.61 0 1 1 1.222 0v2.391h2.392a.61.61 0 0 1 0 1.223h-2.391v2.391a.61.61 0 1 1-1.222 0v-2.391z"
        fill="#C78283"
        fillRule="nonzero"
      />
    </g>
  </svg>
);

export default FollowIcon;
