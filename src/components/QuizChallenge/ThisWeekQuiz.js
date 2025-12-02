import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import styled from 'styled-components';
import QuizChallenge from './QuizChallenge';
import QuizCMEPopup from './QuizCMEPopup';
import Modal, { useModal } from '../helpers/Modal';
import { getColor, mediaSizes } from '../../styled/variables';
import { Mixpanel } from '../../mixpanel';

const QuizListWrapper = styled.div`
  margin-bottom: 16px;
  &:last-of-type {
    margin-bottom: 0;
  }
`;

const ChallengeText = styled.p`
  font-size: 18px;
  margin-bottom: 8px;
  color: rgb(120, 144, 156);
  font-weight: 600;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding-left: 16px;
  }
`;

const EachQuiz = styled.div`
  width: 100%;
  padding: 16px 16px 12px;
  margin-bottom: 8px;
  cursor: pointer;
  background: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: ${({ theme }) => getColor(theme).feedCardBoxShadow};
  border-radius: 4px;
  &:last-of-type {
    margin-bottom: 0;
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    border-radius: 0;
  }
`;

const ThisWeekQuiz = ({ quiz }) => {
  const [quizId, setQuizId] = useState(null);
  const dispatch = useDispatch();
  const [infoPopup, toggleInfoPopup] = useModal();

  function toggleCmePopup() {
    infoPopup.hide();
    setQuizId(null);
  }

  function openQuiz(obj) {
    if (obj.show_cme_popup) {
      setQuizId(obj.quiz_id);
      toggleInfoPopup();
    } else {
      Mixpanel.track('WebQuiz', {
        action: 'main_page_topic_select',
        selection_id: obj.quiz_id,
      });
      dispatch(push(`/quiz/${obj.quiz_id}`));
    }
  }

  const popupProps = {
    ...infoPopup,
    hide: toggleCmePopup,
  };

  return (
    <QuizListWrapper>
      <ChallengeText>{quiz.heading}</ChallengeText>
      <Modal {...popupProps} options={{ closeButton: false }}>
        <QuizCMEPopup quizId={quizId} />
      </Modal>
      {quiz.data.map(obj => (
        <EachQuiz
          key={obj.quiz_id}
          role="presentation"
          onClick={() => openQuiz(obj)}
        >
          <QuizChallenge {...obj} />
        </EachQuiz>
      ))}
    </QuizListWrapper>
  );
};

export default ThisWeekQuiz;
