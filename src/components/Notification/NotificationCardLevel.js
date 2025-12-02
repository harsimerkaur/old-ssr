import React from 'react';
import styled from 'styled-components';
import { getColor, getInvertedTheme } from '../../styled/variables';

const NotificationWrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).text.primary};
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
  color: ${({ theme }) => getColor(theme).background.paper};
  font-weight: bold;
`;

const NotificationSubText = styled.p`
  color: ${({ theme }) => getInvertedTheme(theme).text.secondary};
  font-size: 0.9em;
  margin-top: 4px;
  margin-bottom: 0;
`;

const NotificationCardLevel = ({
  sub_text: subText,
  icon_url: iconUrl,
  text,
}) => (
  <NotificationWrapper className="notification-in-view">
    <NotificationLeft>
      <NotificationImage
        src={iconUrl}
        alt={`Notification Card Level - ${text}`}
      />
    </NotificationLeft>
    <NotificationRight>
      <NotificationText>{text}</NotificationText>
      <NotificationSubText dangerouslySetInnerHTML={{ __html: subText }} />
    </NotificationRight>
  </NotificationWrapper>
);

export default NotificationCardLevel;
