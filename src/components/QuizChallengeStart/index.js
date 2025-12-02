import React, { useEffect, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import Loadable from 'react-loadable';
import QuizLoader from '../QuizLoader';
import DetailHelmet from './DetailHelmet';
import CrossIcon from '../CrossIcon';
import BackgroundButton from '../basics/BackgroundButton';
import { setQuizInStore, getQuizDetails } from '../../actions/quiz';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { getColor, mediaSizes } from '../../styled/variables';
import { Mixpanel } from '../../mixpanel';

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ '../Feedback'),
  loading: () => null,
  modules: ['../Feedback'],
  webpack: () => [require.resolveWeak('../Feedback')],
});

const Wrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  height: 100%;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    height: 100vh;
    overflow-y: scroll;
  }
`;

const CrossLink = styled(Link)`
  display: flex;
  justify-content: flex-end;
  padding: 20px;
`;

const Icon = styled(CrossIcon)`
  height: 20px;
  width: 20px;
  line {
    stroke-width: 2px;
    stroke-linecap: round;
  }
`;

const Details = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  background-color: inherit;
`;

const Name = styled.h1`
  text-align: center;
  letter-spacing: 0.01px;
  color: ${({ theme }) => getColor(theme).text.primary};
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 28px;
`;

const Image = styled.img`
  width: 90px;
  height: 90px;
  margin-bottom: 38px;
`;

const Title2 = styled.h3`
  margin: 0 0 42px;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const Questions = styled.p`
  font-size: 18px;
  margin-bottom: 20px;
  color: ${({ theme }) => getColor(theme).text.primary};
  span {
    color: inherit;
    font-weight: 600;
  }
`;

const Time = styled.p`
  font-size: 18px;
  margin-bottom: 80px;
  color: ${({ theme }) => getColor(theme).text.primary};
  span {
    color: inherit;
    font-weight: 600;
  }
`;

const LinkedButton = styled(BackgroundButton)`
  width: 100%;
  font-weight: 600;
  padding: 16px 0;
  border-radius: 4px;
`;

const QuizChallengeStart = ({ match }) => {
  const dispatch = useDispatch();
  const { quizData, sessionID } = useSelector(store => store.quizReducer);
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const { quiz_id: quizId } = match.params;

  const isMobileViewport = useIsMobile();

  useEffect(() => {
    dispatch(setQuizInStore(quizId));
    const data = match.params;
    if (sessionID) {
      data.temp_session_id = sessionID;
    }
    dispatch(getQuizDetails(data));
    Mixpanel.track('WebQuiz', {
      action: 'topic_started',
      selection_id: quizId,
    });
  }, []);

  if (Object.prototype.hasOwnProperty.call(quizData, quizId)) {
    const { quizPopup = {} } = quizData[quizId];
    if (Object.keys(quizPopup).length === 0) {
      return <QuizLoader />;
    }
    return (
      <Fragment>
        <Wrapper className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
          <DetailHelmet />
          {OtpVerified && (
            <CrossLink to="/quiz">
              <Icon />
            </CrossLink>
          )}
          <Details>
            <Name>{quizPopup.title1}</Name>
            <Image src={quizPopup.icon} alt={quizPopup.title1} />
            <Title2>{quizPopup.title2}</Title2>
            <Questions>
              Number of questions : <span>{quizPopup.no_questions}</span>
            </Questions>
            <Time>
              Time alloted : <span>{quizPopup.allotted_time / 60} minutes</span>
            </Time>
            <LinkedButton
              to={{
                pathname: '/questions',
                state: { source: 'quizchallenge' },
              }}
              asLink
            >
              {quizPopup.button_text}
            </LinkedButton>
          </Details>
        </Wrapper>
        <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
          {OtpVerified && !isMobileViewport && <Feedback />}
        </div>
      </Fragment>
    );
  }
  return <QuizLoader />;
};

export default QuizChallengeStart;
