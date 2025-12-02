import React from 'react';
import styled from 'styled-components';
import { getColor, mediaSizes } from '../../styled/variables';

const FAQWrapper = styled.div`
  display: block;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin: 16px 0 20px;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding: 0 12px;
  }
`;

const Heading = styled.h2`
  font-size: 20px;
  font-weight: bold;
  margin: 0;
  margin-bottom: 8px;
`;

const ListItems = styled.ul`
  padding: 0;
`;

const ListItem = styled.li`
  list-style-type: none;
  margin-bottom: 20px;
  &:last-of-type {
    margin-bottom: 0;
  }
`;

const Question = styled.h3`
  font-size: 16px;
  font-weight: bold;
  margin: 0;
`;

const AnswerWrapper = styled.div`
  display: block;
`;

const AnswerText = styled.p`
  margin: 0;
  font-size: 14px;
`;

const FAQ = ({ faqData }) => (
  <FAQWrapper itemScope itemType="https://schema.org/FAQPage">
    <Heading>Frequently Asked Questions</Heading>
    <ListItems>
      {faqData.map(({ question, answer, answerWrapper = 'p' }) => (
        <ListItem
          key={question}
          itemScope
          itemProp="mainEntity"
          itemType="https://schema.org/Question"
        >
          <Question itemProp="name">{question}</Question>
          <AnswerWrapper
            itemScope
            itemProp="acceptedAnswer"
            itemType="https://schema.org/Answer"
          >
            <AnswerText itemProp="text" as={answerWrapper}>
              {answer}
            </AnswerText>
          </AnswerWrapper>
        </ListItem>
      ))}
    </ListItems>
  </FAQWrapper>
);

export default FAQ;
