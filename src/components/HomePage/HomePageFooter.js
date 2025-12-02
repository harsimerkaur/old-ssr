/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { currentYear } from '../../constants/AppConstants';
import {
  PHONE_NUMBER,
  CONTACT_EMAIL,
  ADDRESS,
  FACEBOOK_URL,
  GOOGLE_PLUS_URL,
  TWITTER_URL,
  LINKEDIN_URL,
} from '../../constants/CompanyData';
import { getColor, mediaSizes } from '../../styled/variables';

const FooterWrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  color: ${({ theme }) => getColor(theme).background.paper};
  padding: 40px 40px 10px;
`;

const ContainerWrapper = styled.div`
  display: flex;
  flex-direction: row;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    flex-direction: column;
  }
`;

const Logo = styled.img`
  height: 25px;
  object-fit: contain;
  margin-bottom: 12px;
`;

const SubText = styled.p`
  color: ${({ theme }) => getColor(theme).text.secondary};
`;

const LinkText = styled.a`
  margin-bottom: 10px;
  display: block;
`;

const LogoChild = styled.div`
  flex: 0 1 25%;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    flex: 0 1 100%;
  }
  p {
    margin-bottom: 30px;
  }
  p:last-of-type {
    font-size: 14px;
  }
`;

const ListChild = styled.div`
  flex: 0 1 25%;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    flex: 0 1 100%;
  }
`;

const ConnectChild = styled.div`
  flex: 0 1 16%;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    flex: 0 1 100%;
  }
  ul {
    padding-left: 0;
  }
`;

const AddressChild = styled.div`
  flex: 0 1 34%;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    flex: 0 1 100%;
  }
`;

const FooterList = styled.ul`
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding-left: 0;
  }
`;

const FooterListItem = styled.li`
  list-style: none;
  padding: 5px;
  font-weight: 400;
  font-size: 14px;
  &:nth-child(1) a {
    color: ${({ theme }) => getColor(theme).text.primary};
    text-transform: uppercase;
    font-weight: bold;
  }
  a {
    color: ${({ theme }) => getColor(theme).text.secondary};
    &:hover {
      color: ${({ theme }) => getColor(theme).text.primary};
    }
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding-left: 0;
  }
`;

const HomePageFooter = ({ doctorCount, cityCount }) => (
  <FooterWrapper>
    <ContainerWrapper className="container nopadding">
      <LogoChild className="animated fadeInRight delay-05s">
        <Logo
          src="https://media.curofy.com/ic_logo_cross_landscape_positive.svg"
          alt="Roundglass Curofy Logo"
        />
        <SubText>
          India&apos;s largest social network and knowledge platform for
          doctors.
        </SubText>
        <SubText>© Copyright {currentYear} Curofy.</SubText>
        <LinkText href="https://curofy.com/privacy">Privacy Policy</LinkText>
        <LinkText href="https://curofy.com/terms">Terms & Conditions</LinkText>
      </LogoChild>

      <ListChild className="animated fadeInRight delay-07s">
        <FooterList>
          <FooterListItem>
            <a href="#">Company</a>
          </FooterListItem>
          {/* <FooterListItem>
            <a href="https://curofy.com/team">Curofy Team</a>
          </FooterListItem> */}
          {/* <FooterListItem>
            <a href="https://curofy.com/people">Curofy People</a>
          </FooterListItem> */}
          {/* <FooterListItem>
            <a href="https://curofy.com/press">Curofy - In the Press</a>
          </FooterListItem> */}
          {/* <FooterListItem>
            <a href="https://curofy.com/hiring">We are Hiring</a>
          </FooterListItem> */}
          {/* <FooterListItem>
            <a href="https://dealers.curofy.com/">Medtech Devices</a>
          </FooterListItem>
          <FooterListItem>
            <a href="https://recruiter.curofy.com">Recruiters</a>
          </FooterListItem> */}
          <FooterListItem>
            <a href="https://curofy.com/doctors-directory">Doctors Directory</a>
          </FooterListItem>
        </FooterList>
      </ListChild>

      <ConnectChild className="animated fadeInRight delay-11s">
        <FooterList>
          <FooterListItem>
            <a href="#">Connect</a>
          </FooterListItem>
          {/* <FooterListItem>
            <a href="http://blog.curofy.com">Blog</a>
          </FooterListItem> */}
          <FooterListItem>
            <a href={FACEBOOK_URL}>Facebook</a>
          </FooterListItem>
          <FooterListItem>
            <a href={LINKEDIN_URL}>LinkedIn</a>
          </FooterListItem>
          {/* <FooterListItem>
            <a href={GOOGLE_PLUS_URL}>Google Plus</a>
          </FooterListItem>
          <FooterListItem>
            <a href={TWITTER_URL}>Twitter</a>
          </FooterListItem> */}
        </FooterList>
      </ConnectChild>

      <AddressChild className="animated fadeInRight delay-09s">
        <FooterList>
          <FooterListItem>
            <a href="#">Address</a>
          </FooterListItem>
          <FooterListItem>
            <SubText>
              {ADDRESS.map((add, index) => (
                <Fragment key={add}>
                  {add}
                  {index !== ADDRESS.length - 1 && <br />}
                </Fragment>
              ))}
            </SubText>
          </FooterListItem>
          <FooterListItem>
            {/* <SubText>Call - {PHONE_NUMBER}</SubText> */}
          </FooterListItem>
          <FooterListItem>
            <SubText>
              Email-&nbsp;
              <Link
                to="#"
                onClick={() => {
                  window.location = `mailto:${CONTACT_EMAIL}`;
                }}
              >
                {CONTACT_EMAIL}
              </Link>
            </SubText>
          </FooterListItem>
        </FooterList>
        {/* <a href="https://mixpanel.com/f/partner" rel="nofollow">
          <img
            src="//cdn.mxpnl.com/site_media/images/partner/badge_light.png"
            alt="Mobile Analytics"
          />
        </a> */}
      </AddressChild>
    </ContainerWrapper>
  </FooterWrapper>
);

export default HomePageFooter;
