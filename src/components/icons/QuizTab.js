import React from 'react';

function QuizTab(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="24"
      viewBox="0 0 14 24"
      {...props}
    >
      <g
        fill="#FFF"
        fillRule="nonzero"
        stroke="#78909C"
        strokeWidth="1"
        transform="translate(1 1)"
      >
        <circle cx="6" cy="11" r="6" />
        <rect width="6" height="2" x="3" y="18" rx="1" />
        <rect width="6" height="2" x="3" y="20.5" rx="1" />
        <rect width="1" height="3" x="5.5" y="0" rx="0.5" />
        <rect
          width="1"
          height="3"
          x="1.5"
          y="1"
          rx="0.5"
          transform="rotate(-40 2 2.5)"
        />
        <rect
          width="1"
          height="3"
          x="9.5"
          y="1"
          rx="0.5"
          transform="rotate(30 10 2.5)"
        />
      </g>
    </svg>
  );
}

export default QuizTab;
