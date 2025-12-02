import React from 'react';
import styled from 'styled-components';
import QuizLogin from './QuizLogin';
import CongratsBanner from '../icons/CongratsBanner';
import { getColor } from '../../styled/variables';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
`;

const Banner = styled(CongratsBanner)`
  width: 100%;
`;

const MiddleArea = styled.div`
  flex: 1;
`;

const FadedButton = styled.button`
  border-radius: 80px;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1);
  background-image: linear-gradient(98deg, #10c0a9, #00789b);
  padding: 12px 0;
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).background.paper};
  border: 0;
  margin: 24px;
`;

const CoverLoginWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
`;

const CongratsText = styled.h3`
  font-size: 20px;
  font-weight: bold;
  color: ${({ theme }) => getColor(theme).background.paper};
  margin: 18px 0 16px 16px;
`;

const FadedBackground = styled.div`
  flex: 1;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  opacity: 0.88;
  padding: 120px 30px 0;
`;

const OneStep = styled.h5`
  color: ${({ theme }) => getColor(theme).text.primary};
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 28px;
  text-align: center;
`;

const QuizPendingLogin = () => (
  <Wrapper>
    <Banner />
    <MiddleArea />
    {/* <FadedButton type="button">Challenge Friends</FadedButton> */}
    <CoverLoginWrapper>
      <CongratsText>Congratulations</CongratsText>
      <FadedBackground>
        <OneStep>You are just one step away from getting your result!</OneStep>
        <QuizLogin />
      </FadedBackground>
    </CoverLoginWrapper>
  </Wrapper>
);

export default QuizPendingLogin;
