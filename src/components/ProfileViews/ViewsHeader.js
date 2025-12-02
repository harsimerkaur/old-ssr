import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { getColor, getInvertedTheme } from '../../styled/variables';

const ViewsSubtextSection = styled.div`
  width: 100%;
  border-bottom: 1px solid
    ${({ theme }) => getInvertedTheme(theme).text.primary};
`;

const HeaderText = styled.h1`
  font-size: 24px;
  font-weight: bold;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin: 0 0 16px;
`;

const ViewsMobile = styled.div`
  display: flex;
`;

const ViewCount = styled.p`
  font-size: 24px;
  font-weight: bold;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin-right: 8px;
`;

const ViewsSubtext = styled.p`
  font-size: 14px;
  font-weight: bold;
  text-align: left;
  color: #000000;
`;

const ProfileLink = styled(Link)`
  text-decoration: none;
  &,
  &:focus,
  &:active {
    color: ${({ theme }) => getColor(theme).base};
    font-weight: bold;
  }
`;

const ViewsHeader = ({ webCount, alternateUsername }) => (
  <ViewsSubtextSection>
    <HeaderText className="visible-lg">Your Profile Views</HeaderText>
    <ViewsMobile>
      <ViewCount className="hidden-lg">{webCount}</ViewCount>
      <ViewsSubtext>
        Views on your Curofy Website&nbsp;
        <ProfileLink to={alternateUsername} className="profile-link_1">
          https://curofy.com/
          {alternateUsername}
        </ProfileLink>
        <br />
        in past 30 days
      </ViewsSubtext>
    </ViewsMobile>
  </ViewsSubtextSection>
);

export default ViewsHeader;
