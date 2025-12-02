import React from 'react';
import styled from 'styled-components';
import { getColor } from '../../styled/variables';

const Wrapper = styled.div`
  margin-top: 24px;
`;

const AnswerHead = styled.div`
  color: ${({ theme }) => getColor(theme).text.primary};
  font-size: 14px;
  font-weight: 600;
  font-style: italic;
  margin-bottom: 4px;
`;

const AnswerBody = styled.p`
  color: ${({ theme }) => getColor(theme).text.secondary};
  margin-bottom: 0;
  font-size: 14px;
`;

const AnswerExplanation = ({ explanation = '' }) => {
  if (explanation.length === 0) {
    return null;
  }
  return (
    <Wrapper>
      <AnswerHead>Answer Explanation</AnswerHead>
      <AnswerBody>{explanation}</AnswerBody>
    </Wrapper>
  );
};

export default AnswerExplanation;
