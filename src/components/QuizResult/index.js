import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { replace } from 'connected-react-router';
import styled from 'styled-components';
import QuizPendingLogin from './QuizPendingLogin';
import QuizResultHelmet from './QuizResultHelmet';
import ResultShown from './ResultShown';

const ResultWrapper = styled.div`
  height: 100vh !important;
`;

const QuizResult = () => {
  const dispatch = useDispatch();
  const { quizId, quizData } = useSelector(store => store.quizReducer);
  const quizResultData = quizData[quizId] || {};
  const { quizResult = {}, quizPending = false } = quizResultData;

  if (Object.keys(quizResult).length === 0 && !quizPending) {
    dispatch(replace('/quiz'));
    return null;
  }

  return (
    <ResultWrapper className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
      <QuizResultHelmet />
      {quizPending ? (
        <QuizPendingLogin />
      ) : (
        <ResultShown quizResult={quizResult} quizId={quizId} />
      )}
    </ResultWrapper>
  );
};

export default QuizResult;
