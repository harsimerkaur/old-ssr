import React from 'react';
import { Helmet } from 'react-helmet';
import { getSEOUrl } from '../../helpers/helperFunctions';

const NewsPageHelmet = ({ newsInView }) => {
  const url = `https://curofy.com/news/${newsInView.id}-${getSEOUrl(
    newsInView.title
  )}`;
  return (
    <Helmet>
      <meta charSet="utf-8" />
      <title>{newsInView.title}</title>
      <meta name="description" content={newsInView.description} />
      <meta property="og:title" content={newsInView.title} />
      <meta property="og:description" content={newsInView.description} />
      <meta property="og:url" content={url} />
    </Helmet>
  );
};

export default NewsPageHelmet;
