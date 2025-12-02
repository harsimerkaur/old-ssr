import React from 'react';
import { useDispatch } from 'react-redux';
import {
  NotificationLink,
  NotificationImage,
  NotificationData,
  NotificationHeaderText,
  NotificationSubContainer,
  NotificationTimer,
  NotificationText,
} from './NotificationLink';
import { readNotificationClick } from '../../actions/extras';
import { Mixpanel } from '../../mixpanel';

const NotificationNews = ({
  id,
  notification_id: notificationId,
  read,
  icon,
  title1: title,
  message1: message,
  unix_timestamp: unixTimestamp,
}) => {
  const dispatch = useDispatch();

  function newsLink() {
    dispatch(readNotificationClick(notificationId));
    Mixpanel.track('WebNotification', {
      action: 'click',
      notification_click: 'news',
    });
  }

  return (
    <NotificationLink
      to={`/news/${id}`}
      onClick={newsLink}
      className="notification-in-view"
      read={read}
    >
      <NotificationImage icon={icon} />
      <NotificationData>
        <NotificationHeaderText>{title}</NotificationHeaderText>
        <NotificationSubContainer>
          <NotificationText>{message}</NotificationText>
        </NotificationSubContainer>
        <NotificationTimer unixTimestamp={unixTimestamp} />
      </NotificationData>
    </NotificationLink>
  );
};

export default NotificationNews;
