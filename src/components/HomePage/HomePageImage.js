import React, { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import HomeHeaderSideBar from './HomeHeaderSideBar';
import HomeSignupSection from './HomeSignupSection';
import HomePageCarousel from './HomePageCarousel';
import { getColor, mediaSizes } from '../../styled/variables';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { Link } from 'react-router-dom';

const ImageWrapper = styled.div`
  background-image: url('https://media.curofy.com/884eca5163eb953b2c8d6c0b0d93a58d.jpg');
  background-size: cover;
  padding-bottom: 50px;
  width: 100%;
  background-repeat: no-repeat;
  background-attachment: fixed;
  ${({ isEnhanced }) =>
    isEnhanced
      ? `
    background-image: url('https://media.curofy.com/884eca5163eb953b2c8d6c0b0d93a58d.jpg');
    @media only screen and (max-width: ${mediaSizes.medium}) {
      background-image: url('https://media.curofy.com/884eca5163eb953b2c8d6c0b0d93a58d.jpg');
    }
  `
      : ''};
`;

const MiddleWrapper = styled.div`
  padding: 30px 136px 0;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding: 30px 14px 14px;
  }
`;

const MiddleChild = styled.div``;

const LeftWrapper = styled(MiddleChild)`
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding: 20px;
  }
`;

const CurofyWrapper = styled.div`
  margin-bottom: 52px;
`;

const Heading = css`
  font-size: 40px;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.5;
  letter-spacing: normal;
  color: ${({ theme }) => getColor(theme).background.paper};
  text-shadow: 4px 2px 9px rgba(0, 0, 0, 0.2);
  font-weight: 600;
  margin-bottom: 0;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    font-size: 36px;
    text-align: center;
    margin: 0;
  }
`;

const Heading1 = styled.h1`
  ${Heading}
  margin: 0;
`;
const Heading2 = styled.h1`
  margin: 0;
  ${Heading}
`;
const HeadingSmall = styled.h1`
  ${Heading}
  margin: 0;
  font-size: 32px;
  font-weight: normal;
  line-height: 0.5;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    font-size: 28px;
    text-align: center;
    margin: 0;
  }
`;

const SubText = styled.p`
  font-size: 16px;
  line-height: 1.5;
  letter-spacing: 0.5px;
  color: ${({ theme }) => getColor(theme).background.paper};
  text-shadow: 4px 2px 9px rgba(0, 0, 0, 0.2);
  margin-bottom: 0;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    text-align: center;
    font-size: 14px;
  }
`;

const RgWrapper = styled.div`
  @media only screen and (max-width: ${mediaSizes.medium}) {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
`;

const RgHeading = styled.h2`
  margin: 0 0 8px;
  font-weight: 600;
  font-size: 28px;
  color: ${({ theme }) => getColor(theme).background.paper};
  @media only screen and (max-width: ${mediaSizes.medium}) {
    text-align: center;
    font-size: 24px;
    margin-bottom: 4px;
  }
`;

const RgSubText = styled(SubText)`
  margin-bottom: 14px;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    margin-bottom: 8px;
  }
`;

const RgButtonLink = styled.a`
  background-color: rgba(0, 0, 0, 0.4);
  padding: 8px 20px;
  display: inline-block;
  color: ${({ theme }) => getColor(theme).background.paper};
  font-size: 14px;
  font-weight: 600;
`;

const buttonFontStyle = css`
  font-size: 13px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.38;
  letter-spacing: normal;
  text-align: center;
`;
const RGLinks = styled.div`
  display: flex;
`;
const GetStartedLink = styled.a`
  padding: 8px 32px;
  border-radius: 100px;
  background-color: #d5491f;
  color: #fff;
  ${buttonFontStyle}
`;
const LearnMoreLink = styled(Link)`
  padding: 8px 32px;
  border-radius: 100px;
  background-color: #fff;
  margin-left: 10px;
  color: #272727;
  ${buttonFontStyle}
`;

const MobileCurofyImg = styled.img``;

const HomePageImage = ({ doctorCount }) => {
  const [isEnhanced, setEnhanced] = useState(false);
  const isMobileViewport = useIsMobile();
  const { CROSS_PLUS_URL } = process.env;

  // got from CSS-Tricks - https://css-tricks.com/the-blur-up-technique-for-loading-background-images/
  useEffect(() => {
    // Quit early if older browser (e.g. IE 8).
    if (!('addEventListener' in window)) {
      return;
    }
    const img = new Image();
    img.src = 'https://media.curofy.com/884eca5163eb953b2c8d6c0b0d93a58d.jpg';
    img.onload = () => {
      setEnhanced(true);
    };
  }, []);

  return (
    <ImageWrapper isEnhanced={isEnhanced}>
      <HomeHeaderSideBar />
      <MiddleWrapper>
        <LeftWrapper>
          <CurofyWrapper>
            <Heading1>RoundGlass Curofy</Heading1>
            <br />
            <HeadingSmall>is now part of</HeadingSmall>
            <br />
            <Heading2>RoundGlass Cross</Heading2>
            <SubText>
              Grow your practice, your knowledge and your reach with a new and
              improved Roundglass Curofy
            </SubText>
          </CurofyWrapper>
          {/* <RgWrapper>
              <RgHeading>
              Now supporting e-Consult via {!isMobileViewport && <br />}{' '}
              RoundGlass Cross
            </RgHeading>
            <RgSubText>
              Create your profile and start your remote consultation today
            </RgSubText>
            <RgButtonLink
              href="https://doctor.rgcross.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sign Up
            </RgButtonLink>
          </RgWrapper> */}
          <RGLinks>
            <GetStartedLink target="_blank" href={CROSS_PLUS_URL}>
              Get Started
            </GetStartedLink>
            <LearnMoreLink to="/curofy-now-part-of-roundglass-cross">
              Learn More
            </LearnMoreLink>
          </RGLinks>
        </LeftWrapper>
        <MiddleChild>
          {/* <HomeSignupSection /> */}
          <MobileCurofyImg src="https://media.curofy.com/4b70aac3ff0e6694be2575ad8f6d2d7b.jpg" />
        </MiddleChild>
      </MiddleWrapper>
      <HomePageCarousel />
    </ImageWrapper>
  );
};

export default HomePageImage;
