import React, { useState } from 'react';
import styled from 'styled-components';
import {
  brandingGreenColor,
  getColor,
  mediaSizes,
} from '../../styled/variables';

const ReadMoreLink = styled.span`
  cursor: pointer;
  color: ${({ theme }) => getColor(theme).base};
  margin-left: 1%;
`;

const ReadMoreText = styled.p`
  font-size: 1rem;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    font-size: 0.875rem !important;
  }
`;
const ReadMore = ({ children, count = 50 }) => {
  const text = children;
  const [isReadMore, setIsReadMore] = useState(true);
  const toggleReadMore = () => {
    setIsReadMore(!isReadMore);
  };
  if (text && text.length < count) {
    return text;
  }
  return (
    <ReadMoreText className="text">
      {isReadMore ? text.slice(0, count) : text}
      <ReadMoreLink
        role="link"
        onClick={toggleReadMore}
        className="read-or-hide"
      >
        {isReadMore ? '...read more' : ' show less'}
      </ReadMoreLink>
    </ReadMoreText>
  );
};

export default ReadMore;
