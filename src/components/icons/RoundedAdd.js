import React from 'react';

function RoundedAdd(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="512"
      height="512"
      viewBox="0 0 512 512"
      {...props}
    >
      <path
        fill="#FFF"
        fillRule="nonzero"
        stroke="none"
        strokeWidth="1"
        d="M281.6 128h-51.2v102.4H128v51.2h102.4V384h51.2V281.6H384v-51.2H281.6V128zM256 0C115.2 0 0 115.2 0 256s115.2 256 256 256 256-115.2 256-256S396.8 0 256 0zm0 460.8c-112.64 0-204.8-92.16-204.8-204.8 0-112.64 92.16-204.8 204.8-204.8 112.64 0 204.8 92.16 204.8 204.8 0 112.64-92.16 204.8-204.8 204.8z"
      />
    </svg>
  );
}

export default RoundedAdd;
