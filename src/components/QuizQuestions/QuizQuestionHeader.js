import React, { Fragment } from 'react';
import styled from 'styled-components';
import { getColor, quizYellow } from '../../styled/variables';
import { Mixpanel } from '../../mixpanel';
import CrossIcon from '../CrossIcon';

const Wrapper = styled.div`
  padding: 18px 16px;
  display: flex;
  align-items: center;
`;

const Icon = styled(CrossIcon)`
  height: 14px;
  width: 14px;
  cursor: pointer;
  margin-right: 20px;
  line {
    stroke: ${({ theme }) => getColor(theme).text.primary};
    stroke-width: 4px;
    stroke-linecap: round;
  }
`;

const QuizIndex = styled.p`
  flex: auto;
  margin-bottom: 0;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.01px;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const Time = styled.p`
  margin-bottom: 0;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).base};
`;

const LowerBorder = styled.div`
  height: 5px;
  position: relative;
  background-color: ${({ theme }) => getColor(theme).divider};
`;

const FilledBorder = styled.div`
  background-color: ${quizYellow};
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: ${({ width }) => `${width}%`};
`;

function parseTime(second) {
  const min = Math.floor(second / 60);
  const sec = second % 60;
  return ('0' + min).slice(-2) + ' : ' + ('0' + sec).slice(-2);
}

const QuizQuestionHeader = ({
  seconds,
  questionIndex,
  noOfQuestions,
  cancelQuiz,
}) => {
  function quizQuiz() {
    Mixpanel.track('WebQuiz', {
      action: 'quit_popup_click',
    });
    cancelQuiz();
  }

  return (
    <Fragment>
      <Wrapper>
        <Icon onClick={quizQuiz} />
        <QuizIndex>
          Question {questionIndex + 1} of {noOfQuestions}
        </QuizIndex>
        <Time>{parseTime(seconds)}</Time>
      </Wrapper>
      <LowerBorder>
        <FilledBorder width={(questionIndex / noOfQuestions) * 100} />
      </LowerBorder>
    </Fragment>
  );
};

export default QuizQuestionHeader;
