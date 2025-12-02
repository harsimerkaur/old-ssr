import React from 'react';
import styled from 'styled-components';
import QuestionEachAnswer from './QuestionEachAnswer';
import AnswerExplanation from './AnswerExplanation';
import { getColor, mediaSizes } from '../../styled/variables';

const Wrapper = styled.div`
  position: relative;
  overflow-y: ${({ showFb }) => (showFb ? 'hidden' : 'scroll')};
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding-bottom: 104px;
  }
`;

const EachQuestion = styled.div`
  background-color: ${({ theme, isEven }) =>
    isEven ? getColor(theme).background.paper : getColor(theme).divider};
  border-bottom: ${({ theme }) => `1px solid ${getColor(theme).divider}`};
  padding: 16px;
`;

const QuestionText = styled.p`
  color: ${({ theme }) => getColor(theme).text.primary};
  font-weight: 600;
  font-size: 16px;
  margin-bottom: 14px;
  line-height: 1.44;
`;

const QuestionImage = styled.img`
  object-fit: contain;
  width: 50%;
  margin: 0 auto 12px;
  display: block;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    width: 100%;
    margin: 0 0 12px;
  }
`;

const QuizAnswers = ({ showFb = true, questions = [], children }) => {
  return (
    <Wrapper showFb={showFb}>
      {questions.map((question, index) => (
        <EachQuestion
          key={question.question_text + question.correct_answer_text}
          isEven={index % 2 === 0}
        >
          <QuestionText>
            {index + 1}. {question.question_text}
          </QuestionText>
          {question.quiz_question_pic && (
            <QuestionImage src={question.quiz_question_pic} />
          )}
          <QuestionEachAnswer {...question} />
          <AnswerExplanation explanation={question.explanation} />
        </EachQuestion>
      ))}
      {children}
    </Wrapper>
  );
};

export default QuizAnswers;
