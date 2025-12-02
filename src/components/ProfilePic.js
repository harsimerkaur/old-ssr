import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../componentcss/profilepic.css';

const ProfilePic = ({
  name = 'Curofy Doctor',
  url = '',
  alternateUsername = '/home',
  userWebFullUrl = '',
  propsForImageContainer = {},
  propsForImage = {},
  propsForNameContainer = {},
  propsForName = {},
  commonProps = {},
  asLink = true,
  dataNoindex = false,
}) => {
  const [isImageLoadingError, setError] = useState(false);
  function setImageLoadingError() {
    setError(true);
  }

  const propsProfileName = {
    name,
    alternateUsername,
    userWebFullUrl,
    propsForNameContainer,
    propsForName,
    commonProps,
    asLink,
  };

  const { className, ...otherPropsForImage } = propsForImage;

  if (url.length > 0 && url !== 'no image') {
    if (isImageLoadingError === false) {
      return (
        <div {...propsForImageContainer}>
          {asLink ? (
            <Link to={`/doctor/${userWebFullUrl}`} {...commonProps}>
              <img
                src={url}
                alt={`${name}`}
                className={`${className}`}
                {...otherPropsForImage}
                onError={setImageLoadingError}
                data-noindex={dataNoindex}
              />
            </Link>
          ) : (
            <span {...commonProps}>
              <img
                src={url}
                alt={`${name}`}
                className={`${className}`}
                {...otherPropsForImage}
                onError={setImageLoadingError}
                data-noindex={dataNoindex}
              />
            </span>
          )}
        </div>
      );
    }
    return <ProfilePicName {...propsProfileName} />;
  }
  return <ProfilePicName {...propsProfileName} />;
};

const ProfilePicName = ({
  name,
  alternateUsername,
  userWebFullUrl,
  propsForNameContainer,
  propsForName,
  commonProps,
  asLink,
}) => {
  let firstLetter = name.split('Dr. ');
  if (firstLetter.length > 1) {
    firstLetter = firstLetter[1][0];
  } else {
    firstLetter = firstLetter[0][0];
  }
  let temp = '#6507B7';
  if (
    firstLetter === 'A' ||
    firstLetter === 'B' ||
    firstLetter === 'C' ||
    firstLetter === 'D' ||
    firstLetter === 'E'
  ) {
    temp = '#E4040B';
  } else if (
    firstLetter === 'G' ||
    firstLetter === 'H' ||
    firstLetter === 'I' ||
    firstLetter === 'J' ||
    firstLetter === 'K'
  ) {
    temp = '#11C10A';
  } else if (
    firstLetter === 'M' ||
    firstLetter === 'N' ||
    firstLetter === 'O' ||
    firstLetter === 'P' ||
    firstLetter === 'Q'
  ) {
    temp = '#5DDB83';
  } else if (
    firstLetter === 'S' ||
    firstLetter === 'T' ||
    firstLetter === 'U' ||
    firstLetter === 'V' ||
    firstLetter === 'W'
  ) {
    temp = '#1A23E0';
  }
  const { style } = propsForName;
  return (
    <div {...propsForNameContainer}>
      {asLink ? (
        <Link to={`/doctor/${userWebFullUrl}`} {...commonProps}>
          <p {...propsForName} style={{ backgroundColor: temp, ...style }}>
            {firstLetter}
          </p>
        </Link>
      ) : (
        <span {...commonProps}>
          <p {...propsForName} style={{ backgroundColor: temp, ...style }}>
            {firstLetter}
          </p>
        </span>
      )}
    </div>
  );
};

export default ProfilePic;
