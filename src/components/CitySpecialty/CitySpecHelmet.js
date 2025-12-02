import React from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { getAPIHost } from '../../helpers/helperFunctions';

const CitySpecHelmet = ({
  title = 'Doctors in Curofy',
  helmetDoctorsCount = 10,
}) => {
  const location = useLocation();
  const renderedTitle = `Top ${helmetDoctorsCount} ${title} | Book online now | Curofy`;

  const DESCRIPTION = `Book Appointment with Best ${title}. View Doctor’s List, Fee & Timings, Priority Appointment Slot, Address & Phone Numbers of Top ${title}.`;

  const canonicalURL = `${getAPIHost()}${location.pathname}`;

  return (
    <Helmet>
      <meta charSet="UTF-8" />
      <title>{renderedTitle}</title>
      <meta name="description" content={DESCRIPTION} />
      <meta property="og:title" content={renderedTitle} />
      <meta property="og:description" content={DESCRIPTION} />
      <link rel="canonical" href={canonicalURL} />
    </Helmet>
  );
};

export default CitySpecHelmet;
