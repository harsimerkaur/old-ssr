import React from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { push } from 'connected-react-router';
import { getColor } from '../../styled/variables';
import CongratsBanner from '../icons/CongratsBanner';
import CloseIcon from '../icons/CloseIcon';

const QuizStats = styled.div`
  width: 100%;
  position: relative;
  display: flex;
`;

const Banner = styled(CongratsBanner)`
  width: 100%;
  background-color: ${({ theme }) => getColor(theme).divider};
`;

const ResultsArea = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 18px 14px;
`;

const UpperPart = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Congrats = styled.p`
  color: ${({ theme }) => getColor(theme).background.paper};
  margin-bottom: 0;
  font-size: 20px;
  font-weight: 600;
`;

const CrossWrapper = styled.div`
  width: 36px;
  height: 36px;
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  svg {
    height: 24px;
    width: 24px;
    fill: ${({ theme }) => getColor(theme).background.paper};
  }
`;

const LowerPart = styled.div`
  display: flex;
  align-items: center;
  margin-top: 20px;
`;

const DataWrapper = styled.div`
  text-align: center;
  flex: 1;
`;

const RankWrapper = styled(DataWrapper)``;

const ScoreWrapper = styled(DataWrapper)``;

const Title = styled.p`
  margin-bottom: 0;
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).background.paper};
`;

const Text = styled.p`
  margin-bottom: 0;
  font-size: 36px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const ImageWrapper = styled.div`
  flex: auto;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const UserImage = styled.img`
  width: 80px;
  height: 80px;
  box-shadow: 0 2px 3px 0 rgba(0, 0, 0, 0.5);
  border: ${({ theme }) => `2px solid ${getColor(theme).background.paper}`};
  border-radius: 100%;
`;

const ResultBanner = ({
  rank_text: rankText = '',
  score_text: scoreText = '',
  user_image: userImage,
}) => {
  const dispatch = useDispatch();

  function closeApp() {
    dispatch(push('/quiz'));
  }

  return (
    <QuizStats>
      <Banner />
      <ResultsArea>
        <UpperPart>
          <Congrats>Congratulations!</Congrats>
          <CrossWrapper onClick={closeApp}>
            <CloseIcon />
          </CrossWrapper>
        </UpperPart>
        <LowerPart>
          <RankWrapper>
            <Title>Your Rank:</Title>
            <Text>{rankText}</Text>
          </RankWrapper>
          <ImageWrapper>
            <UserImage
              src={
                userImage.web
                  ? userImage.web
                  : 'https://static.curofy.com/web/images/profile.jpg'
              }
            />
          </ImageWrapper>
          <ScoreWrapper>
            <Title>Your Score:</Title>
            <Text>{scoreText}</Text>
          </ScoreWrapper>
        </LowerPart>
      </ResultsArea>
    </QuizStats>
  );
};

export default ResultBanner;
