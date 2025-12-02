import React from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import ChevronRight from '../icons/ChevronRight';
import { getColor, mediaSizes } from '../../styled/variables';
import { shareQuizOnFacebook } from '../../actions/quiz';
import { Mixpanel } from '../../mixpanel';

const Footer = styled.div`
  box-shadow: 0 -2px 4px 0 rgba(0, 0, 0, 0.1);
  background-color: ${({ theme }) => getColor(theme).background.paper};
  padding: 8px 14px;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 2;
  }
`;

const ChallengeText = styled.p`
  color: ${({ theme }) => getColor(theme).text.primary};
  font-size: 14px;
`;

const ChallengeButton = styled.button`
  border-radius: 80px;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1);
  background-image: linear-gradient(98deg, #10c0a9, #00789b);
  padding: 12px 0;
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).background.paper};
  border: 0;
  width: 100%;
  position: relative;
`;

const RightIcon = styled(ChevronRight)`
  width: 28px;
  height: 28px;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.5);
  fill: ${({ theme }) => getColor(theme).background.paper};
  border: ${({ theme }) => `1px solid ${getColor(theme).background.paper}`};
  border-radius: 100%;
  background-color: rgba(255, 255, 255, 0.5);
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
`;

const ChallengeFooter = ({
  text = '',
  buttonText = '',
  isOpenedFromWeb = true,
  quizId = 1,
  quizBnc = '',
  buttonRoute = '',
}) => {
  const dispatch = useDispatch();

  function challengeFriendsFacebookWeb() {
    dispatch(shareQuizOnFacebook());
    Mixpanel.track('WebQuiz', {
      action: 'challenge_friends_faceboook_web',
      quiz_taken_id: quizId,
    });
    if (typeof window !== 'undefined') {
      window.FB.ui({
        method: 'feed',
        link: quizBnc,
        display: 'popup',
        mobile_iframe: true,
      });
    }
  }

  function challengeFriendsFacebookApp() {
    dispatch(shareQuizOnFacebook());
    Mixpanel.track('WebQuiz', {
      action: 'challenge_friends_faceboook_app',
      quiz_taken_id: quizId,
    });
    window.location.href = buttonRoute;
  }

  function handleChallengeClick() {
    if (isOpenedFromWeb) {
      challengeFriendsFacebookWeb();
    } else {
      challengeFriendsFacebookApp();
    }
  }

  return (
    <Footer>
      <ChallengeText>{text}</ChallengeText>
      <ChallengeButton type="button" onClick={handleChallengeClick}>
        {buttonText}
        <RightIcon />
      </ChallengeButton>
    </Footer>
  );
};

export default ChallengeFooter;
