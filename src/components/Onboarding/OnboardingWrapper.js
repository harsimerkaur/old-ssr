import React, { Fragment } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import SignupHelmet from './SignupHelmet';
import AddNotificationPopup from '../AddNotificationPopup';
import { currentYear } from '../../constants/AppConstants';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { useActionChange, useOtpVerification } from './helpers';
import { getColor, mediaSizes } from '../../styled/variables';
import '../../componentcss/signupnew.css';

const Wrapper = styled.div`
  background-image: linear-gradient(
    119deg,
    ${({ theme }) => getColor(theme).base},
    #006579
  );
  min-height: 100vh;
  width: 100%;
  overflow: hidden;
  object-fit: cover;
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    background-color: ${({ theme }) => getColor(theme).background.paper};
    background-image: none;
  }
`;

const LogoSection = styled(Link)`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
`;

const MobileLogo = styled.img`
  height: 32px;
  object-fit: contain;
`;

const DesktopLogo = styled.img`
  width: 209px;
  object-fit: contain;
`;

const MainSection = styled.div`
  flex: 1;
  width: 80%;
  margin: 52px 0 36px;
  border-radius: 4px;
  background-color: ${({ theme }) => getColor(theme).divider};
  display: flex;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    width: 100%;
    height: auto;
    margin-top: 0;
    border-radius: 0;
  }
`;

const ScreenImageContainer = styled.div`
  flex: 2;
  padding-top: 50px;
  border-top-left-radius: inherit;
  border-bottom-left-radius: inherit;
`;

const ScreenImage = styled.img`
  object-fit: contain;
  width: 430px;
  margin: 0 auto 20px;
  display: block;
`;

const LoginSteps = styled.div`
  color: ${({ theme }) => getColor(theme).text.primary};
  padding: 0 50px;
`;

const LoginStepsHead = styled.h2`
  font-size: 16px;
  margin: 0 0 8px;
`;

const Line = styled.div`
  width: 69px;
  height: 1px;
  border-bottom: solid 1px ${({ theme }) => getColor(theme).text.primary};
  margin-bottom: 20px;
`;

const StepLists = styled.ul`
  padding: 0;
`;

const Step = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 16px;
`;

const StepCounter = styled.p`
  border: 1px solid ${({ theme }) => getColor(theme).base};
  color: ${({ theme }) => getColor(theme).base};
  border-radius: 50%;
  font-size: 12px;
  font-weight: 600;
  margin-right: 12px;
  margin-bottom: 0;
  height: 24px;
  width: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const StepText = styled.p`
  margin-bottom: 0;
  font-size: 14px;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const ChildrenWrapper = styled.div`
  flex: 1;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  border-top-right-radius: inherit;
  border-bottom-right-radius: inherit;
  > div {
    border-radius: inherit;
  }
`;

const LinksFooter = styled.footer`
  flex: 1;
  width: 80%;
  display: flex;
  align-items: center;
`;

const LeftSide = styled.ul`
  flex: 3;
  padding: 0;
  display: flex;
  justify-content: space-between;
`;

const LeftLinkWrapper = styled.li`
  display: block;
`;

const LeftLink = styled(Link)`
  font-size: 12px;
  color: ${({ theme }) => getColor(theme).background.paper};
`;

const RightSide = styled.p`
  flex: 2;
  text-align: right;
  font-size: 12px;
  margin: 0;
  color: ${({ theme }) => getColor(theme).background.paper};
`;

const OnboardingWrapper = ({ children }) => {
  const isMobileViewport = useIsMobile();

  useActionChange();
  useOtpVerification();

  return (
    <Fragment>
      <SignupHelmet />
      <AddNotificationPopup />
      <Wrapper>
        <LogoSection to="/">
          {isMobileViewport ? (
            <MobileLogo
              src="https://media.curofy.com/ic_logo_cross_landscape_positive.svg"
              alt="Roundglass Curofy logo"
            />
          ) : (
            <DesktopLogo
              src="https://media.curofy.com/ic_logo_cross_landscape_primary_negative.svg"
              alt="Roundglass Curofy logo"
            />
          )}
        </LogoSection>
        <MainSection>
          {!isMobileViewport && (
            <ScreenImageContainer>
              <ScreenImage src="https://media.curofy.com/4c32e2e804dc84df3726b89b05c8ad4d.jpg" />
              <LoginSteps>
                <LoginStepsHead>Web Login in just 2 Steps:</LoginStepsHead>
                <Line />
                <StepLists>
                  <Step>
                    <StepCounter>1</StepCounter>
                    <StepText>
                      Enter mobile number on the Web login page
                    </StepText>
                  </Step>
                  <Step>
                    <StepCounter>2</StepCounter>
                    <StepText>
                      Enter the OTP received via Notification / SMS on Curofy
                      App in your mobile
                    </StepText>
                  </Step>
                </StepLists>
              </LoginSteps>
            </ScreenImageContainer>
          )}
          <ChildrenWrapper>{children}</ChildrenWrapper>
        </MainSection>
        {!isMobileViewport && (
          <LinksFooter>
            <LeftSide>
              <LeftLinkWrapper>
                <LeftLink to="/">About Us</LeftLink>
              </LeftLinkWrapper>
              <LeftLinkWrapper>
                <LeftLink to="mailto:curofy.support@round.glass?Subject=Login%20Query">
                  Support
                </LeftLink>
              </LeftLinkWrapper>
              <LeftLinkWrapper>
                <LeftLink to="/news">Medical News</LeftLink>
              </LeftLinkWrapper>
              <LeftLinkWrapper>
                <LeftLink
                  to={{
                    pathname: '/doctor_search',
                    state: { source: 'signup-page' },
                  }}
                >
                  Search Doctors
                </LeftLink>
              </LeftLinkWrapper>
              <LeftLinkWrapper>
                <LeftLink to="/medical-events">Medical Events</LeftLink>
              </LeftLinkWrapper>
            </LeftSide>
            <RightSide>© {currentYear} CUROFY</RightSide>
          </LinksFooter>
        )}
      </Wrapper>
    </Fragment>
  );
};

export default OnboardingWrapper;
