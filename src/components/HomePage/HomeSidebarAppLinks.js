import React, { Fragment } from 'react';
import styled from 'styled-components';
import {
  ANDROID_APP_URL,
  IOS_APP_URL,
  CONTACT_EMAIL,
  PHONE_NUMBER,
} from '../../constants/CompanyData';
import { getColor, mediaSizes } from '../../styled/variables';

const LinkContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 36px;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    flex-direction: column;
    margin-bottom: 48px;
    a:first-of-type {
      margin-bottom: 8px;
    }
  }
`;

const LinkWrapper = styled.a`
  flex: 0 1 46%;
`;

const LinkImage = styled.img`
  height: 45px;
`;

const ContactText = styled.p`
  font-size: 14px;
  color: ${({ theme }) => getColor(theme).text.secondary};
  @media only screen and (max-width: ${mediaSizes.medium}) {
    text-align: center;
  }
`;

const APP_LINKS = [
  {
    link: ANDROID_APP_URL,
    img: 'https://media.curofy.com/118cef94410dd477f8e23ee15f6bd5ca.jpg',
    title: 'Google Play Store',
  },
  {
    link: IOS_APP_URL,
    img: 'https://media.curofy.com/0bdf875334f0edbd260d19cf287dfcd7.jpg',
    title: 'Apple App Store',
  },
];

const HomeSidebarAppLinks = () => (
  <Fragment>
    <LinkContainer>
      {APP_LINKS.map(eachLink => (
        <LinkWrapper key={eachLink.title} href={eachLink.link}>
          <LinkImage src={eachLink.img} alt={eachLink.title} />
        </LinkWrapper>
      ))}
    </LinkContainer>
    <ContactText>
      Have any questions? or Need help
      <br /> Contact us
    </ContactText>
    {/* <ContactText>
      Call - {PHONE_NUMBER}
      <br /> Email - {CONTACT_EMAIL}
    </ContactText> */}
  </Fragment>
);

export default HomeSidebarAppLinks;
