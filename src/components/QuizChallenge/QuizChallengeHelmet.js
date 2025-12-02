import React from 'react';
import { Helmet } from 'react-helmet';

const QuizChallengeHelmet = () => {
  const renderedTitle = 'Answer to Learn from Quiz | Curofy';

  const DESCRIPTION =
    'Take these quizzes at Curofy to test your knowledge on a variety of fun and interesting topics.';

  return (
    <Helmet>
      <meta charSet="UTF-8" />
      <title>{renderedTitle}</title>
      <meta name="description" content={DESCRIPTION} />
      <meta property="og:title" content={renderedTitle} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta
        property="og:image"
        content="https://curofy-static.s3.amazonaws.com/web/images/curofy_logo4.png"
      />
    </Helmet>
  );
};

export default QuizChallengeHelmet;
