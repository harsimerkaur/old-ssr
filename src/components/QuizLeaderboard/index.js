import React, { Fragment, useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Loadable from 'react-loadable';
import styled from 'styled-components';
import QuizLeaderboardHelmet from './QuizLeaderboardHelmet';
import LeaderboardHeaderMobile from './LeaderboardHeaderMobile';
import SelfLeaderboardData from './SelfLeaderboardData';
import LeaderboardList from './LeaderboardList';
import QuizLoader from '../QuizLoader';
import { getQuizLeaderboard } from '../../actions/quiz';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { isInViewport, tryFn } from '../../helpers/helperFunctions';
import { mediaSizes } from '../../styled/variables';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/quizpage.css';

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ '../Feedback'),
  loading: () => null,
  modules: ['../Feedback'],
  webpack: () => [require.resolveWeak('../Feedback')],
});

const LeaderboardData = styled.div`
  margin-top: 0;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    margin-top: 56px;
  }
`;

const QuizLeaderboard = ({ match, location }) => {
  const { quizId } = match.params;
  const source = tryFn(() => location.state.source, 'direct');
  const { leaderboardData, leaderboardLoading, actionType } = useSelector(
    store => store.quizReducer
  );
  const {
    self_user_data: selfUserData = {},
    users_data: quizUsers = [],
  } = leaderboardData;
  const [moreLoad, setMoreLoad] = useState(true);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();
  const isMobileViewport = useIsMobile();

  useEffect(() => {
    function handleFetch() {
      const allUsersDisplayed = document.querySelectorAll(
        '[data-role="user-leaderboard-wrapper"]'
      );
      if (allUsersDisplayed.length > 0 && moreLoad) {
        const lastUser = allUsersDisplayed[allUsersDisplayed.length - 1];
        if (isInViewport(lastUser) && !isLoading) {
          setIsLoading(true);
        }
      }
    }
    window.addEventListener('scroll', handleFetch);
    return () => {
      window.removeEventListener('scroll', handleFetch);
    };
  });

  useEffect(() => {
    if (isLoading) {
      dispatch(getQuizLeaderboard(page, quizId));
      Mixpanel.track('WebQuiz', {
        action: 'shown',
        screen: 'leaderboard_list',
        source,
        quizId,
        page,
      });
      setPage(page + 1);
    }
  }, [isLoading]);

  useEffect(() => {
    if (leaderboardLoading === false) {
      setIsLoading(false);
    }
  }, [leaderboardLoading]);

  useEffect(() => {
    if (actionType === 'LEADERBOARD_NO_MORE_DATA') {
      setIsLoading(false);
      setMoreLoad(false);
    }
  }, [actionType]);

  if (isLoading && page === 0) {
    return <QuizLoader />;
  }

  return (
    <Fragment>
      <QuizLeaderboardHelmet />
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        <LeaderboardHeaderMobile />
        <LeaderboardData>
          {Object.keys(selfUserData).length > 0 && (
            <SelfLeaderboardData {...selfUserData} />
          )}
          {quizUsers.length > 0 && <LeaderboardList users={quizUsers} />}
          {isLoading && (
            <div style={{ textAlign: 'center' }}>
              <div className="lds-ring">
                <div />
                <div />
                <div />
                <div />
              </div>
            </div>
          )}
        </LeaderboardData>
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {!isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default QuizLeaderboard;
