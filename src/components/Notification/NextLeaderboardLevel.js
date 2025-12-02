import React from 'react';
import styled from 'styled-components';
import { getColor } from '../../styled/variables';
import { hexToRgb } from '../../styled/helpers';

const NotificationWrapper = styled.div`
  padding-top: 12px !important;
`;

const NotificationActual = styled.div`
  display: flex;
  width: 100%;
  padding: 12px 16px;
  border-radius: 4px;
  background: linear-gradient(to right, #009b5f, #00899b);
`;

const NotificationLeft = styled.div`
  margin-right: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const NotificationImage = styled.img`
  height: 40px;
  width: 40px;
  object-fit: contain;
`;

const NotificationRight = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
`;

const NotificationText = styled.div`
  color: ${({ theme }) => hexToRgb(getColor(theme).background.paper, 0.96)};
  font-size: 0.8em;
`;

const NotificationSubText = styled.p`
  color: ${({ theme }) => getColor(theme).background.paper};
  font-weight: bold;
  margin-top: 4px;
  margin-bottom: 0;
`;

const NextLeaderboardLevel = ({
  icon_url: iconUrl,
  text,
  sub_text: subText = '',
}) => (
  <NotificationWrapper className="notification-in-view">
    <NotificationActual>
      <NotificationLeft>
        <NotificationImage
          src={iconUrl}
          alt={`Next Leaderboard Level - ${text}`}
        />
      </NotificationLeft>
      <NotificationRight>
        <NotificationText>{text}</NotificationText>
        {subText.length > 0 && (
          <NotificationSubText>{subText}</NotificationSubText>
        )}
      </NotificationRight>
    </NotificationActual>
  </NotificationWrapper>
);

export default NextLeaderboardLevel;
