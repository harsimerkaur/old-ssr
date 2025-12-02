import React from 'react';
import { Helmet } from 'react-helmet';

const TITLE =
  'Top Healthcare News in Seconds: Latest Medical news Update | Curofy';
const DESCRIPTION = `Waste no more time, read short news updates in less than 70 words with Curofy short News. All daily news updates related to Medicine, Healthcare, Medical Education and much more.`;

const ShortNewsHelmet = () => (
  <Helmet>
    <meta charSet="utf-8" />
    <title>{TITLE}</title>
    <meta name="description" content={DESCRIPTION} />
    <meta property="og:title" content={TITLE} />
    <meta property="og:description" content={DESCRIPTION} />
    <meta property="og:url" content="https://curofy.com/short-news" />
  </Helmet>
);

export default ShortNewsHelmet;
