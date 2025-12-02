import React from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import FbButton from '../basics/FbButton';
import { getColor } from '../../styled/variables';
import { shareQuizOnFacebook } from '../../actions/quiz';

const Wrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.16), #000000);
  backdrop-filter: blur(1px);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 40px 32px;
`;

const ShareQuizText = styled.p`
  color: ${({ theme }) => getColor(theme).background.paper};
  font-weight: 600;
  font-size: 18px;
  line-height: 1.39;
  margin-bottom: 28px;
`;

const ShareFb = styled(FbButton)`
  width: 100%;
`;

const QuizFbOverlay = () => {
  const dispatch = useDispatch();

  function fbShareClick() {
    dispatch(shareQuizOnFacebook());
  }

  return (
    <Wrapper>
      <ShareQuizText>
        Share this quiz with your friends to see all the answers
      </ShareQuizText>
      <ShareFb onClick={fbShareClick}>Share on Facebook</ShareFb>
    </Wrapper>
  );
};

export default QuizFbOverlay;
