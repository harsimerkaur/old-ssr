import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import styled from 'styled-components';
import QuizQuestion from './QuizQuestion';
import QuestionHelmet from './QuestionHelmet';
import QuizQuestionHeader from './QuizQuestionHeader';
import QuizQuit from './QuizQuit';
import QuizTimeUp from './QuizTimeUp';
import Modal, { useModal } from '../helpers/Modal';
import { submitAnswer } from '../../actions/quiz';
import { getColor } from '../../styled/variables';
import { tryFn } from '../../helpers/helperFunctions';

const QuizQuestionWrapper = styled.div`
  height: 100%;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  overflow: auto;
  border: 1px solid #ddd;
`;

const QuizQuestions = ({ location }) => {
  const { quizId, quizData, questionIndex } = useSelector(
    store => store.quizReducer
  );
  const { quizQuestions = [], quizPopup = {} } = quizData[quizId] || {};
  const question = quizQuestions[questionIndex] || {};
  const [totalTime, setTotalTime] = useState(quizPopup.allotted_time || 0);
  const [timeEllapsed, setTimeEllapsed] = useState(0);
  const [quitPopup, toggleQuitPopup] = useModal();
  const dispatch = useDispatch();

  const source = tryFn(() => location.state.source, 'direct');

  useEffect(() => {
    const interval = setInterval(() => {
      if (totalTime > 0) {
        setTotalTime(t => t - 1);
      } else {
        setTotalTime(0);
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [questionIndex, totalTime]);

  function calculateTimeForQuizSubmission(questionId, optionId) {
    const ellapsedTime = quizPopup.allotted_time - totalTime;
    const timeTaken = ellapsedTime - timeEllapsed;
    setTimeEllapsed(ellapsedTime);
    dispatch(
      submitAnswer(questionId, timeTaken, optionId, quizQuestions.length)
    );
  }

  if (source !== 'quizchallenge' || Object.keys(question).length === 0) {
    dispatch(push('/quiz'));
    return null;
  }

  return (
    <QuizQuestionWrapper className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
      <QuestionHelmet />
      <QuizQuestionHeader
        seconds={totalTime}
        questionIndex={questionIndex}
        noOfQuestions={quizQuestions.length}
        cancelQuiz={toggleQuitPopup}
      />
      <QuizQuestion
        key={questionIndex}
        questionIndex={questionIndex}
        calculateTimeForQuizSubmission={calculateTimeForQuizSubmission}
        question={question}
      />
      {totalTime === 0 && <QuizTimeUp />}
      <Modal {...quitPopup} options={{ closeButton: false }}>
        <QuizQuit togglePopup={toggleQuitPopup} />
      </Modal>
    </QuizQuestionWrapper>
  );
};

export default QuizQuestions;
