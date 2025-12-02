import React, { Fragment } from 'react';
import styled, { css } from 'styled-components';
import CheckMark from '../icons/CheckMark';
import CloseIcon from '../icons/CloseIcon';
import { getColor, getInvertedTheme } from '../../styled/variables';

const NotAttempted = styled.p`
  color: #ff7575;
  margin-bottom: 12px;
`;

const AnswerHead = styled.div`
  color: ${({ theme }) => getInvertedTheme(theme).text.secondary};
  font-size: 12px;
`;

const AnswerBody = styled.p`
  margin-bottom: ${({ isCorrect }) => (isCorrect ? 0 : '12px')};
  color: ${({ isCorrect, theme }) =>
    isCorrect ? getColor(theme).base : '#ff7575'};
  display: flex;
  align-items: center;
`;

const sharedIconStyle = css`
  margin-right: 10px;
  height: 20px;
  width: 20px;
`;

const Right = styled(CheckMark)`
  ${sharedIconStyle};
  fill: ${({ theme }) => getColor(theme).base};
`;

const Wrong = styled(CloseIcon)`
  ${sharedIconStyle};
  fill: #ff7575;
`;

const Answer = ({ isCorrect, isMine, text }) => (
  <Fragment>
    <AnswerHead>{isMine ? 'Your Answer' : 'Correct Answer'}</AnswerHead>
    <AnswerBody isCorrect={isCorrect}>
      {isCorrect ? <Right /> : <Wrong />}
      {text}
    </AnswerBody>
  </Fragment>
);

const QuestionEachAnswer = ({
  attempted: isAttempted = false,
  answer_correct: isAnswerCorrect = false,
  user_answer_text: usersAnswer = '',
  correct_answer_text: correctAnswer = '',
}) => {
  if (isAttempted === false) {
    return (
      <Fragment>
        <NotAttempted>Not Attempted</NotAttempted>
        <Answer isCorrect isMine={false} text={correctAnswer} />
      </Fragment>
    );
  }
  if (isAnswerCorrect) {
    return <Answer isCorrect isMine text={usersAnswer} />;
  }
  return (
    <Fragment>
      <Answer isCorrect={false} isMine text={usersAnswer} />
      <Answer isCorrect isMine={false} text={correctAnswer} />
    </Fragment>
  );
};

export default QuestionEachAnswer;
