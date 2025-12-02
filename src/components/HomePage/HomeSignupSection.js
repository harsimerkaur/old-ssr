import React, { Fragment } from 'react';
import styled from 'styled-components';
import SignUpHomeComponent from '../Onboarding/SignupHomeComponent';
import { ANDROID_APP_URL, IOS_APP_URL } from '../../constants/CompanyData';
import { useIsMobile } from '../../actions/VerifyMobileAction';

const APP_LINKS = {
  'Google Play Store': {
    image: 'https://media.curofy.com/118cef94410dd477f8e23ee15f6bd5ca.jpg',
    url: ANDROID_APP_URL,
  },
  'Apple App Store': {
    image: 'https://media.curofy.com/0bdf875334f0edbd260d19cf287dfcd7.jpg',
    url: IOS_APP_URL,
  },
};

const AppLinksContainer = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin-top: 24px;
`;

const AppLink = styled.a`
  width: 40%;
  img {
    width: 100%;
  }
`;

const HomeSignupSection = () => {
  const isMobileViewport = useIsMobile();

  return (
    <Fragment>
      <SignUpHomeComponent />
      {isMobileViewport && (
        <AppLinksContainer>
          {Object.entries(APP_LINKS).map(appLink => (
            <AppLink key={appLink[0]} href={appLink[1].url}>
              <img src={appLink[1].image} alt={appLink[0]} />
            </AppLink>
          ))}
        </AppLinksContainer>
      )}
    </Fragment>
  );
};

export default HomeSignupSection;
