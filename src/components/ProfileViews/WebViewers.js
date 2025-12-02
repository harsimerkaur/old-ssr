import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { getColor } from '../../styled/variables';

const WebProfileViews = styled.div`
  border-radius: 4px;
  background-color: rgba(236, 239, 241, 0.5);
  margin-top: 24px;
  padding: 16px 0;
`;

const WebConstantUsers = styled.img`
  height: 69px;
  display: block;
  margin: auto;
`;

const WebViewCount = styled.p`
  font-size: 24px;
  font-weight: bold;
  letter-spacing: 1px;
  text-align: center;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin-bottom: 0;
`;

const WebViewSubtext = styled.p`
  font-size: 14px;
  text-align: center;
  color: ${({ theme }) => getColor(theme).text.secondary};
`;

const WebLink = styled(Link)`
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  color: ${({ theme }) => getColor(theme).base};
  display: block;
  text-decoration: none;
  &:hover {
    font-weight: bold;
    color: ${({ theme }) => getColor(theme).base};
  }
`;

const WebViewers = ({ webCount, alternateUsername }) => (
  <WebProfileViews className="hidden-xs">
    <WebConstantUsers
      src="https://media.curofy.com/14207b9d9f8b5dfb734b87e095a22f93.jpg"
      alt="Curofy Profile Views footer filtered users"
    />
    <WebViewCount>{webCount}</WebViewCount>
    <WebViewSubtext>
      People viewed your profile
      <br />
      from your website
    </WebViewSubtext>
    <WebLink to={alternateUsername}>
      https://curofy.com/{alternateUsername}
    </WebLink>
  </WebProfileViews>
);

export default WebViewers;
