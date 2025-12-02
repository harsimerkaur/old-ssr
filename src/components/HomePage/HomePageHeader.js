import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import TopBanner from '../TopBanner';
import ArrowRight from '../icons/ArrowRight';
import ChevronDown from '../icons/ChevronDown';
import { getColor, mediaSizes } from '../../styled/variables';
import { useScrollingNavbar } from './helpers';
import {
  WHITE_LOGO,
  DARK_LOGO,
  BUSINESS_DROPDOWN,
} from '../../constants/CompanyData';

const HeaderWrapper = styled.header`
  width: 100%;
  ${({ isWhiteShown }) =>
    isWhiteShown &&
    `
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
  `}
`;

const NavbarWrapper = styled.nav`
  padding: 20px 80px 0 80px;
  border: 0;
  width: 100%;
  border-radius: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${({ isWhiteShown, theme }) =>
    isWhiteShown ? getColor(theme).background.paper : 'transparent'};
  ${({ isWhiteShown }) =>
    isWhiteShown &&
    `
  box-shadow: rgba(108, 108, 117, 0.1) 0px 4px 20px;
  padding-bottom: 12px;
  `}
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding-left: 24px;
    padding-right: 0;
    padding-top: 12px;
  }
`;

const LeftNav = styled.div`
  flex: 0 1 60%;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const CurofyLogo = styled.img`
  height: 24px;
  object-fit: contain;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    height: 20px;
    width: 150px;
  }
`;

const RightNav = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TopNavOption = styled.div`
  padding: 12px 20px;
  position: relative;
  cursor: pointer;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    display: none;
  }
`;

const NavOptionText = styled.p`
  font-size: 12px;
  color: ${({ isWhiteShown, theme }) =>
    isWhiteShown
      ? getColor(theme).text.secondary
      : getColor(theme).background.paper};
  margin-bottom: 0;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  svg {
    fill: ${({ isWhiteShown, theme }) =>
      isWhiteShown
        ? getColor(theme).text.secondary
        : getColor(theme).background.paper};
  }
`;

const ChevronDownIcon = styled(ChevronDown)`
  height: 10px;
  width: 16px;
  margin-left: 4px;
`;

const NavDropdown = styled.div`
  visibility: hidden;
  position: absolute;
  top: 110%;
  left: -100%;
  z-index: 3;
  background-color: #f6f9fc;
  color: #414146;
  box-shadow: 4px 10px 40px rgba(110, 110, 110, 0.4);
  border-radius: 5px;
  padding: 20px 32px 16px 16px;
  &::after {
    content: '';
    border-bottom: 10px solid #f6f9fc;
    border-left: 10px solid transparent;
    border-right: 10px solid transparent;
    position: absolute;
    top: -10px;
    right: 7%;
    width: 0;
    height: 0;
  }
  ${TopNavOption}:hover & {
    visibility: visible;
  }
`;

const NavItem = styled.a`
  display: flex;
  margin-bottom: 12px;
  &:last-of-type {
    margin-bottom: 0;
  }
`;

const NavItemImage = styled.img`
  height: 48px;
  width: 40px;
  object-fit: contain;
  margin-right: 12px;
`;

const NavItemText = styled.p`
  margin-bottom: 4px;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const LearnMoreWrapper = styled.div`
  display: flex;
  align-items: center;
  svg {
    width: 11px;
    height: 11px;
    path {
      fill: none;
      stroke: ${({ theme }) => getColor(theme).text.secondary};
      stroke-width: 3px;
    }
  }
`;

const LearnMoreText = styled.p`
  color: ${({ theme }) => getColor(theme).text.secondary};
  font-weight: 600;
  font-size: 12px;
  margin-right: 4px;
  margin-bottom: 0;
`;

const LinkedTopNavOption = styled.a`
  font-size: 12px;
  color: ${({ isWhiteShown, theme }) =>
    isWhiteShown
      ? getColor(theme).text.secondary
      : getColor(theme).background.paper};
  margin-bottom: 0;
  padding: 12px 20px;
  letter-spacing: 1px;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    display: none;
  }
`;

const LinkedTopNavOptionLink = styled.a`
  font-size: 12px;
  margin-bottom: 0;
  padding: 12px 20px;
  letter-spacing: 1px;
  &[data-role='true'] {
    color: ${({ theme }) => getColor(theme).background.paper};
  }
  &[data-role='false'] {
    color: ${({ theme }) => getColor(theme).text.secondary};
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    font-size: 15px;
    font-weight: 600;
  }
`;

const HomePageHeader = ({ getSidebarJSX }) => {
  const isWhiteShown = useScrollingNavbar();

  const logoLinkShown = isWhiteShown ? DARK_LOGO : WHITE_LOGO;
  const { CROSS_PLUS_URL } = process.env;
  return (
    <HeaderWrapper isWhiteShown={isWhiteShown}>
      {/* <TopBanner /> */}
      <NavbarWrapper isWhiteShown={isWhiteShown}>
        <LeftNav>
          <Link to="/">
            <CurofyLogo src={logoLinkShown} alt="Roundglass Curofy" />
          </Link>
        </LeftNav>
        <RightNav>
          {/* <TopNavOption>
            <NavOptionText isWhiteShown={isWhiteShown}>
              BUSINESS
              <ChevronDownIcon />
            </NavOptionText>
            <NavDropdown>
              {BUSINESS_DROPDOWN.map(bizz => (
                <NavItem key={bizz.title} href={bizz.link}>
                  <NavItemImage src={bizz.img} alt={bizz.title} />
                  <div>
                    <NavItemText>{bizz.title}</NavItemText>
                    <LearnMoreWrapper>
                      <LearnMoreText>Learn More</LearnMoreText>
                      <ArrowRight />
                    </LearnMoreWrapper>
                  </div>
                </NavItem>
              ))}
            </NavDropdown>
          </TopNavOption> */}
          {/* <LinkedTopNavOption
            href="https://blog.curofy.com"
            isWhiteShown={isWhiteShown}
          >
            BLOG
          </LinkedTopNavOption> */}
          {/* <LinkedTopNavOption
            href="https://curofy.com/press"
            isWhiteShown={isWhiteShown}
          >
            PRESS
          </LinkedTopNavOption> */}
          <LinkedTopNavOptionLink
            target="_blank"
            href={CROSS_PLUS_URL}
            data-role={!isWhiteShown}
          >
            LOGIN
          </LinkedTopNavOptionLink>
          {getSidebarJSX(isWhiteShown)}
        </RightNav>
      </NavbarWrapper>
    </HeaderWrapper>
  );
};

export default HomePageHeader;
