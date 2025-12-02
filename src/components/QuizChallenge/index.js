import React, { Fragment } from 'react';
import styled from 'styled-components';
import Loadable from 'react-loadable';
import QuizLowerListing from './QuizLowerListing';
import QuizChallengeHelmet from './QuizChallengeHelmet';
import QuizUpperCard from './QuizUpperCard';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { mediaSizes } from '../../styled/variables';
import '../../componentcss/quizpage.css';

const QuizChallenges = styled.div`
  height: 100%;
`;

const QuizBackground = styled.div`
  min-height: 100%;
`;

const QuizListWrapper = styled.div`
  display: block;
  margin-top: 0;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    margin-top: 56px;
  }
`;

const QuizListHeader = Loadable({
  loader: () =>
    import(/* webpackChunkName: "quizlistheader" */ './QuizListHeader'),
  loading: () => null,
  modules: ['./QuizListHeader'],
  webpack: () => [require.resolveWeak('./QuizListHeader')],
});

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ '../Feedback'),
  loading: () => null,
  modules: ['../Feedback'],
  webpack: () => [require.resolveWeak('../Feedback')],
});

const QuizChallenge = () => {
  const isMobileViewport = useIsMobile();

  return (
    <Fragment>
      <QuizChallengeHelmet />
      <QuizChallenges className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        <QuizListWrapper>
          <QuizUpperCard />
          <QuizBackground>
            {isMobileViewport && <QuizListHeader />}
            <QuizLowerListing />
          </QuizBackground>
        </QuizListWrapper>
      </QuizChallenges>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {!isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default QuizChallenge;
