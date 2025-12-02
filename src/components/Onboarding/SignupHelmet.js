import React from 'react';
import { Helmet } from 'react-helmet';

const TITLE = 'Curofy Login';
const DESCRIPTION =
  'Login with 400,000+ Global Community of Doctors, Medical Practitioners which enables peer-to-peer interaction & knowledge-sharing for better clinical decisions.';

const SignupHelmet = () => (
  <Helmet>
    <meta charSet="UTF-8" />
    <title>{TITLE}</title>
    <meta name="description" content={DESCRIPTION} />
    <meta
      property="og:image"
      content="https://curofy-static.s3.amazonaws.com/web/images/curofy_logo4.png"
    />
    <meta property="og:title" content={TITLE} />
    <meta property="og:description" content={DESCRIPTION} />
    <meta property="og:url" content="https://curofy.com/login" />
  </Helmet>
);

export default SignupHelmet;
