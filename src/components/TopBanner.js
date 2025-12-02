import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import styled, { css } from 'styled-components';
import { Link } from 'react-router-dom';
import RGLogo from './icons/RGLogo';
import { moveUserProfileDown } from '../helpers/helperFunctions';

const Wrapper = styled.div`
  background-color: #f15627;
  text-align: center;
  /* padding: 0rem; */
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.2s ease-in-out;
  height: 0;
  ${({ showBanner }) => showBanner && `height: 4.5rem;`};
`;

const BannerIcon = styled.div``;
const BannerMessage = styled.div`
  text-align: left;
  margin-left: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const MessageTitle = styled.div`
  font-size: 16px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.5;
  letter-spacing: normal;
  color: #fff;
`;
const Message = styled.div`
  font-size: 12px;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.33;
  letter-spacing: normal;
  color: #fff;
`;

const SwitchButton = styled.a`
  padding: 5px 22px;
  border-radius: 100px;
  background-color: #fff;
  margin-left: 1rem;
  font-size: 13px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.38;
  letter-spacing: normal;
  text-align: center;
  color: black;
`;

const LearnMoreLink = styled(Link)`
  font-size: 13px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.38;
  letter-spacing: normal;
  text-align: center;
  color: #fff;
  margin-left: 1rem;
`;
const TopBanner = () => {
  const { location } = useSelector(store => store.router);

  const [showBanner, setShowBanner] = useState(true);
  const { CROSS_PLUS_URL } = process.env;
  const handleWindowScroll = () => {
    setTimeout(() => {
      setShowBanner(!(window.scrollY > 130));
    }, 300);
  };

  useEffect(() => {
    if (
      window &&
      typeof window !== 'undefined' &&
      document &&
      typeof document !== 'undefined'
    ) {
      document.addEventListener('scroll', handleWindowScroll);
    }
    return () => {
      document.removeEventListener('scroll', handleWindowScroll);
    };
  }, []);

  useEffect(() => {
    setTimeout(() => {
      moveUserProfileDown();
    }, 200);
  }, [showBanner]);

  const { OtpVerified, grantedAccess } = useSelector(
    store => store.authenticationReducer
  );
  if (
    (!OtpVerified && location.pathname === '/') ||
    (OtpVerified && grantedAccess)
  ) {
    return (
      <Wrapper className="top-banner-wrapper" showBanner={showBanner}>
        {/* <BannerIcon>
          <RGLogo />
        </BannerIcon> */}
        <BannerMessage>
          <MessageTitle>
            <b>RoundGlass Curofy</b> is now part of <b>RoundGlass Cross</b>
          </MessageTitle>
          <SwitchButton target="_blank" href={CROSS_PLUS_URL}>
            Switch to new look
          </SwitchButton>
          <LearnMoreLink to="/curofy-now-part-of-roundglass-cross">
            Learn More
          </LearnMoreLink>
          {/* <Message>A new, improved RoundGlass Curofy - coming soon</Message> */}
        </BannerMessage>
      </Wrapper>
    );
  }
  return null;
};

export default TopBanner;
