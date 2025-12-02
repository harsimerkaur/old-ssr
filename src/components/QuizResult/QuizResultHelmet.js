import React from 'react';
import { Helmet } from 'react-helmet';

const QuizResultHelmet = () => {
  const renderedTitle = 'Quiz Results & Scores | Curofy';

  return (
    <Helmet>
      <meta charSet="UTF-8" />
      <title>{renderedTitle}</title>
      <meta property="og:title" content={renderedTitle} />
    </Helmet>
  );
};

export default QuizResultHelmet;
