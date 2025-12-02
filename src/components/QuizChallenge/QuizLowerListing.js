import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import LoaderPlaceholder from '../PopulateDiscussion/LoaderPlaceholder';
import QuizTopPerformers from './QuizTopPerformers';
import ThisWeekQuiz from './ThisWeekQuiz';
import EmptyQuizView from './EmptyQuizView';

function renderQuizComponent(obj) {
  if (obj.view_type === 1) {
    if (obj.heading === 'Completed' && obj.data.length === 0) {
      return <EmptyQuizView key={obj.heading} />;
    }
    return <ThisWeekQuiz key={obj.heading} quiz={obj} />;
  }
  if (obj.view_type === 2) {
    return <QuizTopPerformers key={obj.heading} {...obj} />;
  }
}

const QuizLowerListing = () => {
  const { quizStatus, challenges = [] } = useSelector(
    store => store.quizReducer
  );

  const [isQuizLoading, setIsQuizLoading] = useState('loading');
  useEffect(() => {
    setIsQuizLoading(quizStatus);
  }, [quizStatus]);

  if (isQuizLoading === 'loaded') {
    return challenges.map(obj => renderQuizComponent(obj));
  }
  return <LoaderPlaceholder />;
};

export default QuizLowerListing;
