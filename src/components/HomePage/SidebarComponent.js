import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import HomeSideBarForm from './HomeSideBarForm';
import HomeSidebarAppLinks from './HomeSidebarAppLinks';
import CrossFilled from '../icons/CrossFilled';
import Career from '../icons/Career';
import Team from '../icons/Team';
import DoctorsDirectory from '../icons/DoctorsDirectory';
import { HOMESIDEBAR_LINKS } from '../../constants/CompanyData';
import { getColor, mediaSizes } from '../../styled/variables';

const SidebarWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background-color: rgba(0, 0, 0, 0.4);
`;

const Sidebar = styled.div`
  flex: 0 1 30%;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  display: flex;
  flex-direction: column;
  overflow-y: scroll;
  transition: transform 250ms ease;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    flex-basis: 90%;
  }
`;

const Button = styled.button`
  flex: none;
  padding: 20px;
  cursor: pointer;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  border: 0;
  outline: 0;
  background-color: transparent;
  svg {
    height: 24px;
    width: 24px;
  }
`;

const CloseText = styled.p`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).text.secondary};
  margin-bottom: 0;
  margin-right: 10px;
`;

const NavWrapper = styled.div`
  padding: 20px 64px 0;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding-left: 44px;
    padding-right: 44px;
  }
`;

const NavListItems = styled.ul`
  padding: 0;
  list-style-type: none;
`;

const NavListItem = styled.li`
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  svg {
    width: 24px;
    height: 24px;
    object-fit: contain;
    margin-right: 20px;
  }
`;

const NavListLink = styled.a`
  font-size: 16px;
  color: ${({ theme }) => getColor(theme).text.primary};
  text-decoration: none;
`;

const LinkWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

const LoginLink = styled(Link)`
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.2px;
  color: ${({ theme }) => getColor(theme).background.paper};
  background-color: ${({ theme }) => getColor(theme).base};
  padding: 12px 18px;
  text-decoration: none;
  border: 0;
  border-radius: 4px;
  outline: none;
`;

const DownloadSection = styled.div`
  padding: 40px 32px 0;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding-left: 24px;
    padding-right: 24px;
  }
`;

const DownloadText = styled.p`
  font-size: 16px;
  color: ${({ theme }) => getColor(theme).text.secondary};
`;

function getSvgForListItem(listItem) {
  switch (listItem) {
    case 'Career':
      return <Career />;
    case 'Team':
      return <Team />;
    case 'People':
      return <Career />;
    case 'Doctors directory':
      return <DoctorsDirectory />;
    default:
      return null;
  }
}

const SidebarComponent = ({ toggleSidebarHandler }) => (
  <SidebarWrapper>
    <Sidebar>
      <Button type="button" onClick={() => toggleSidebarHandler(false)}>
        <CloseText>Close</CloseText>
        <CrossFilled />
      </Button>
      <NavWrapper>
        <NavListItems>
          {HOMESIDEBAR_LINKS.map(eachLink => (
            <NavListItem key={eachLink.title}>
              {getSvgForListItem(eachLink.title)}
              <NavListLink href={eachLink.link}>{eachLink.title}</NavListLink>
            </NavListItem>
          ))}
        </NavListItems>
        <LinkWrapper>
          <LoginLink to="/login">Get started with Curofy</LoginLink>
        </LinkWrapper>
      </NavWrapper>
      <DownloadSection>
        <DownloadText>Download the Curofy App</DownloadText>
        <HomeSideBarForm />
        <HomeSidebarAppLinks />
      </DownloadSection>
    </Sidebar>
  </SidebarWrapper>
);

export default SidebarComponent;
