import React from 'react';
import { Helmet } from 'react-helmet';
import { getAPIHost } from '../../helpers/helperFunctions';

const UserProfileHelmet = ({
  doctorInstance,
  doctorsDisplayName,
  userWebFullUrl,
}) => {
  function getTitleForHelmet() {
    let suffix = '';
    if (doctorInstance.locality.length > 0) {
      suffix = `, ${doctorInstance.locality}`;
    } else if (doctorInstance.user_title.length > 0) {
      suffix = `, ${doctorInstance.user_title}`;
    }
    return `${doctorsDisplayName}${suffix} - Book appointment now | Curofy`;
  }

  function getDescriptionForHelmet() {
    const { user_title: userTitle = '', locality = '' } = doctorInstance;
    const hasTitle = userTitle.length > 0;
    const hasLocality = locality.length > 0;

    let suffix = hasTitle || hasLocality ? ' -' : '';
    if (hasTitle) {
      suffix += ` ${userTitle}`;
    }
    if (hasLocality) {
      suffix += ` in ${locality}`;
    }

    return `${doctorsDisplayName}${suffix}. Book online appointment, discuss cases together, get contact number, years of experience, medical degrees, qualification, other doctors recommendation for ${doctorsDisplayName} | Curofy`;
  }

  const helmetTitle = getTitleForHelmet();
  const helmetDescription = getDescriptionForHelmet();
  const helmetCanonicalUrl = `${getAPIHost()}/doctor/${userWebFullUrl}`;
  return (
    <Helmet>
      <meta charSet="utf-8" />
      <title>{helmetTitle}</title>
      <meta name="description" content={helmetDescription} />
      {doctorInstance.profile_pic_web !== 'no image' && (
        <meta property="og:image" content={doctorInstance.profile_pic_web} />
      )}
      <meta property="og:title" content={helmetTitle} />
      <meta property="og:description" content={helmetDescription} />
      <meta
        property="og:url"
        content={`${getAPIHost()}/doctor/${userWebFullUrl}`}
      />
      <link
        rel="alternate"
        href={`android-app://com.curofy/https/curofy.com/${doctorInstance.alternate_username}`}
      />
      <link rel="canonical" href={helmetCanonicalUrl} />
    </Helmet>
  );
};

export default UserProfileHelmet;
