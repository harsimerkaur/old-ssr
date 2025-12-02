import React, { Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { replace } from 'connected-react-router';
import styled from 'styled-components';
import { getColor } from '../../styled/variables';
import { getQuizDetails } from '../../actions/quiz';
import { Mixpanel } from '../../mixpanel';

const InfoHeader = styled.h6`
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 12px;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const InfoBody = styled.p`
  font-size: 16px;
  margin-bottom: 20px;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const InfoFooter = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 12px;
  margin-left: auto;
  width: 36%;
`;

const InfoButton = styled.button`
  font-size: 16px;
  font-weight: 600;
  border: 0;
  color: ${({ theme }) => getColor(theme).base};
  background-color: ${({ theme }) => getColor(theme).background.paper};
  padding: 0;
  outline: 0;
`;

const QuizQuit = ({ togglePopup }) => {
  const { quizId, questionIndex } = useSelector(store => store.quizReducer);
  const dispatch = useDispatch();

  function showResult() {
    if (questionIndex) {
      Mixpanel.track('WebQuiz', {
        action: 'quit_popup_shown',
        selection: 'quit',
      });
      dispatch(getQuizDetails({ quiz_id: quizId }));
    } else {
      dispatch(replace('/quiz'));
    }
  }

  function handleCancelQuiz() {
    Mixpanel.track('WebQuiz', {
      action: 'quit_popup_shown',
      selection: 'cancel',
    });
    togglePopup();
  }

  return (
    <Fragment>
      <InfoHeader>Quit Challenge</InfoHeader>
      <InfoBody>Are you sure you want to quit the challenge?</InfoBody>
      <InfoFooter>
        <InfoButton type="button" onClick={handleCancelQuiz}>
          Cancel
        </InfoButton>
        <InfoButton type="button" onClick={showResult}>
          OK
        </InfoButton>
      </InfoFooter>
    </Fragment>
  );
};

export default QuizQuit;
