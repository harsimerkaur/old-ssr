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

const NotificationFollowUser = ({
  notification_id: notificationId,
  read,
  icon,
  title1: title,
  message1: message,
  unix_timestamp: unixTimestamp,
  alternate_username: alternateUsername,
  category,
}) => {
  const dispatch = useDispatch();

  function notificationClick() {
    dispatch(readNotificationClick(notificationId));
    Mixpanel.track('WebNotification', {
      action: 'click',
      notification_click: 'follow_user',
      notification_id: notificationId,
      case_category: typeof category === 'undefined' ? 'no category' : category,
    });
  }

  return (
    <NotificationLink
      to={`/${alternateUsername}`}
      onClick={notificationClick}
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

export default NotificationFollowUser;
