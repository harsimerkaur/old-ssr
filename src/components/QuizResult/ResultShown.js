import React, { useEffect, Fragment } from 'react';
import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import ResultWebHeader from './ResultWebHeader';
import ResultBanner from './ResultBanner';
import QuizAnswers from './QuizAnswers';
import ChallengeFooter from './ChallengeFooter';
import QuizFbOverlay from './QuizFbOverlay';
import FbButton from '../basics/FbButton';
import AlarmClock from '../icons/AlarmClock';
import { getColor, mediaSizes } from '../../styled/variables';
import { shareQuizOnFacebook } from '../../actions/quiz';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { Mixpanel } from '../../mixpanel';

const QuizResults = styled.div`
  height: 90vh;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  display: flex;
  flex-direction: column;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    margin-top: ${({ isOpenAppHeaderShown }) =>
      isOpenAppHeaderShown ? '48px' : 0};
    height: ${({ isOpenAppHeaderShown }) =>
      isOpenAppHeaderShown ? 'calc(100vh - 48px)' : '100vh'};
  }
`;

const UserStats = styled.div`
  padding: 0 16px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  background-color: ${({ theme }) => getColor(theme).divider};
  padding-bottom: 12px;
`;

const EachStat = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const StatKey = styled.p`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).text.secondary};
  margin: 0;
`;

const StatData = styled.p`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin: 0;
`;

const ResponseWrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  flex: 1;
  overflow-y: scroll;
  display: flex;
  flex-direction: column;
`;

const TunedWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 30px;
  flex: 1;
`;

const TunedIcon = styled(AlarmClock)`
  height: 28px;
  width: 28px;
  margin-bottom: 12px;
`;

const StayTunedText = styled.h2`
  font-size: 24px;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin: 0 0 8px;
`;

const StayTunedPara = styled.p`
  margin-bottom: 12px;
  font-size: 14px;
`;

const ShareFb = styled(FbButton)`
  width: 100%;
`;

function getTimeTaken(timeTaken) {
  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken - Math.floor(timeTaken / 60) * 60;
  return `${minutes}:${seconds}`;
}

const ResultShown = ({ quizResult, quizId }) => {
  const dispatch = useDispatch();
  const isMobileViewport = useIsMobile();
  const showFb = false; // !quizResult.shared_on_facebook;

  const { opened_from_web: isOpenedFromWeb } = quizResult;
  const isOpenAppHeaderShown = isOpenedFromWeb && isMobileViewport;

  const userStats = {
    'Correct Answers:': `${quizResult.correct_answers}/${quizResult.total_answers}`,
    'Time Taken:': `${getTimeTaken(
      quizResult.time_taken
    )}/${quizResult.allotted_time / 60}`,
  };

  useEffect(() => {
    Mixpanel.track('WebQuiz', {
      action: 'result_page_shown',
      quiz_id: quizId,
    });
  }, []);

  function fbShareClick() {
    dispatch(shareQuizOnFacebook());
  }

  return (
    <Fragment>
      {isOpenAppHeaderShown && (
        <ResultWebHeader appURL={quizResult.bnc_open_app} />
      )}
      <QuizResults isOpenAppHeaderShown={isOpenAppHeaderShown}>
        <ResultBanner {...quizResult} />
        <UserStats>
          {Object.entries(userStats).map(([stat, data]) => (
            <EachStat key={stat}>
              <StatKey>{stat}</StatKey>
              <StatData>&nbsp;{data}</StatData>
            </EachStat>
          ))}
        </UserStats>
        <ResponseWrapper>
          {quizResult.quiz_published_time_text.length > 0 ? (
            <TunedWrapper>
              <TunedIcon />
              <StayTunedText>Stay Tuned</StayTunedText>
              <StayTunedPara>
                {quizResult.quiz_published_time_text}
              </StayTunedPara>
              {showFb && (
                <ShareFb onClick={fbShareClick}>Share on Facebook</ShareFb>
              )}
            </TunedWrapper>
          ) : (
            <QuizAnswers showFb={showFb} questions={quizResult.quiz_questions}>
              {showFb && <QuizFbOverlay />}
            </QuizAnswers>
          )}
          {!showFb && (
            <ChallengeFooter
              text={quizResult.challenge_friends_text}
              buttonText={quizResult.challenge_friends_button_text}
              isOpenedFromWeb={isOpenedFromWeb}
              quizId={quizId}
              quizBnc={quizResult.quiz_bnc}
              buttonRoute={quizResult.challenge_button_route}
            />
          )}
        </ResponseWrapper>
      </QuizResults>
    </Fragment>
  );
};

export default ResultShown;
