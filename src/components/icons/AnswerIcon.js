import React from 'react';

const AnswerIcon = ({ classNames }) => (
  <svg
    id="Capa_1"
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 535.5 535.5"
    className={classNames}
  >
    <polygon points="0,497.25 535.5,267.75 0,38.25 0,216.75 382.5,267.75 0,318.75" />
  </svg>
);

export default AnswerIcon;

AnswerIcon.defaultProps = {
  classNames: '',
};
