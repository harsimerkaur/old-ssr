import React from 'react';
import { Helmet } from 'react-helmet';

const HomeHelmet = ({ doctorCount }) => {
  const DESCRIPTION = `Curofy helps Doctors to Diagnose better, and Cure faster. Over ${doctorCount} doctors are actively discussing real life cases every day on Curofy. Get latest medical updates, medical news, and browse medical jobs.`;
  return (
    <Helmet>
      <meta charSet="UTF-8" />
      <title>Curofy - Diagnose and cure faster</title>
      <meta name="description" content={DESCRIPTION} />
      <meta
        property="og:image"
        content="https://curofy-static.s3.amazonaws.com/web/images/curofy_logo4.png"
      />
      <meta property="og:title" content="Curofy - Diagnose and cure faster" />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:url" content="https://curofy.com/" />
    </Helmet>
  );
};

export default HomeHelmet;
