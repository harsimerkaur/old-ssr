import React from 'react';
import { Helmet } from 'react-helmet';

const QuizLeaderboardHelmet = () => {
  const renderedTitle = 'Quiz Leaderboard | Curofy';

  return (
    <Helmet>
      <meta charSet="UTF-8" />
      <title>{renderedTitle}</title>
      <meta property="og:title" content={renderedTitle} />
    </Helmet>
  );
};

export default QuizLeaderboardHelmet;
