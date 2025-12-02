import React from 'react';

function NewsTab(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="26"
      height="21"
      className="sidebar-main-link-icon"
      viewBox="0 0 26 21"
      {...props}
    >
      <g
        fill="none"
        fillRule="evenodd"
        stroke="#78909C"
        transform="translate(1 1)"
      >
        <g strokeWidth="0.8">
          <rect width="24.1" height="19.57" rx="2" />
          <rect width="7.2" height="6.2" x="3.4" y="3.4" rx="1" />
        </g>
        <rect width="7" height="0.4" x="13.5" y="3.5" rx="0.5" />
        <rect width="7" height="0.4" x="13.5" y="6.5" rx="0.5" />
        <rect width="7" height="0.4" x="13.5" y="9.5" rx="0.5" />
        <rect width="17" height="0.4" x="3.5" y="13" rx="0.5" />
        <rect width="17" height="0.4" x="3.5" y="16.5" rx="0.5" />
      </g>
    </svg>
  );
}

export default NewsTab;
