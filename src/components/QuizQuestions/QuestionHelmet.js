import React from 'react';
import { Helmet } from 'react-helmet';

const QuestionHelmet = () => {
  const renderedTitle = 'Quiz Questions | Curofy';

  return (
    <Helmet>
      <meta charSet="UTF-8" />
      <title>{renderedTitle}</title>
      <meta property="og:title" content={renderedTitle} />
    </Helmet>
  );
};

export default QuestionHelmet;
