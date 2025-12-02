import React from 'react';

function DoctorsDirectory(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="23"
      height="24"
      viewBox="0 0 23 24"
      {...props}
    >
      <g fill="none" fillRule="evenodd" stroke="#263238">
        <rect
          width="22.04"
          height="18.24"
          x="0.48"
          y="5.28"
          strokeWidth="0.96"
          rx="3.84"
        />
        <path
          strokeWidth="0.96"
          d="M.48 14.993V3.831A3.35 3.35 0 013.83.48h7.674a3.357 3.357 0 013.35 3.36v1.173L.48 14.993z"
        />
        <path
          strokeWidth="0.672"
          d="M10.41 9.6a3.708 3.708 0 000 7.416 3.68 3.68 0 002.456-.941l.721.722-.282.283a.218.218 0 000 .31l1.738 1.745a.218.218 0 00.31 0l.874-.876a.218.218 0 000-.31l-1.742-1.741a.217.217 0 00-.296-.017.218.218 0 00-.013.017l-.283.283-.718-.723A3.708 3.708 0 0010.41 9.6z"
        />
      </g>
    </svg>
  );
}

export default DoctorsDirectory;
