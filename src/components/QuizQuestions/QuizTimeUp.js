import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import Modal, { useModal } from '../helpers/Modal';
import BackgroundButton from '../basics/BackgroundButton';
import TimeUpIcon from '../icons/TimeUpIcon';
import { getQuizDetails } from '../../actions/quiz';
import { getColor } from '../../styled/variables';
import { Mixpanel } from '../../mixpanel';

const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const TimesUp = styled.h4`
  font-size: 22px;
  font-weight: bold;
  letter-spacing: 0;
  text-align: center;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin-top: 0;
  margin-bottom: 20px;
`;

const Clock = styled(TimeUpIcon)`
  width: 58.5px;
  height: 68.3px;
  margin-bottom: 16px;
`;

const QuestionWrapper = styled.div`
  margin-bottom: 20px;
  line-height: 1.61;
  letter-spacing: normal;
  text-align: center;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const QuestionHead = styled.h5`
  font-size: 18px;
  margin: 0;
  line-height: 29px;
`;

const QuestionCount = styled.h6`
  font-size: 24px;
  font-weight: 600;
  margin: 0;
  line-height: 29px;
`;

const Button = styled(BackgroundButton)`
  border-radius: 4px;
  width: 100%;
  font-size: 16px;
  font-weight: bold;
  padding: 16px 0;
  margin-bottom: 12px;
`;

const QuizTimeUp = () => {
  const { quizId, questionIndex } = useSelector(store => store.quizReducer);
  const dispatch = useDispatch();
  const [timePopup, toggleTimePopup] = useModal();

  useEffect(() => {
    Mixpanel.track('WebQuiz', {
      action: 'time_up_popup_shown',
      quiz_id: quizId,
    });
  }, []);

  function showResult() {
    Mixpanel.track('WebQuiz', {
      action: 'time_up_popup_result_click',
      quiz_id: quizId,
    });
    dispatch(getQuizDetails({ quiz_id: quizId }));
    toggleTimePopup();
  }

  return (
    <Modal {...timePopup} options={{ closeButton: false }} isShown>
      <ModalBody>
        <TimesUp>Times Up</TimesUp>
        <Clock />
        <QuestionWrapper>
          <QuestionHead>Number of questions attempted :</QuestionHead>
          <QuestionCount>{questionIndex}</QuestionCount>
        </QuestionWrapper>
        <Button onClick={showResult}>Show Result</Button>
      </ModalBody>
    </Modal>
  );
};

export default QuizTimeUp;
