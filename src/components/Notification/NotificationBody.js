import React from 'react';
import styled from 'styled-components';
import Milestones from './Milestones';
import NotificationBlank from '../icons/NotificationBlank';
import makeNotificationList from './categorizeNotifications';
import { getColor, getInvertedTheme } from '../../styled/variables';

const NotificationsForDate = styled.div`
  font-size: 14px;
  border-bottom: 1px solid
    ${({ theme }) => getInvertedTheme(theme).text.secondary};
  &:last-of-type {
    border-bottom: 0;
  }
`;

const NotificationDate = styled.p`
  padding: 10px 16px;
  margin-bottom: 0;
  border-bottom: 1px solid
    ${({ theme }) => getInvertedTheme(theme).text.secondary};
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const NotificationBlankWrapper = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  svg {
    margin-bottom: 16px;
  }
`;

const NotificationBody = ({ notificationList = {}, activeTabName }) => {
  const dateKeys = Object.keys(notificationList);
  if (dateKeys.length === 0) {
    return (
      <NotificationBlankWrapper>
        <NotificationBlank />
        <p>Oops! You don&apos;t have any notification yet.</p>
      </NotificationBlankWrapper>
    );
  }

  if (activeTabName === 'MILESTONES') {
    return <Milestones notificationList={notificationList[0]} />;
  }

  return dateKeys.map(date => {
    const notificationForDate = makeNotificationList(notificationList[date]);
    if (notificationForDate.length > 0) {
      return (
        <NotificationsForDate key={date}>
          <NotificationDate>{date}</NotificationDate>
          {notificationForDate}
        </NotificationsForDate>
      );
    }
    return null;
  });
};

export default NotificationBody;
