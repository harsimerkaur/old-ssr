import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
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

const NotificationProfileViews = ({
  notification_id: notificationId,
  read,
  icon,
  title1: title,
  message1: message,
  unix_timestamp: unixTimestamp,
  category,
}) => {
  const dispatch = useDispatch();
  const { profile = {} } = useSelector(store => store.authenticationReducer);

  function notificationClick() {
    dispatch(readNotificationClick(notificationId));
    Mixpanel.track('WebNotification', {
      action: 'click',
      notification_click: 'profileViews',
      notification_id: notificationId,
      case_category: typeof category === 'undefined' ? 'no category' : category,
    });
  }

  const alternateUsername =
    Object.keys(profile).length > 0 ? profile.user.alternate_username : 'chelp';

  return (
    <NotificationLink
      to={{
        pathname: `/profileviews/${alternateUsername}`,
        state: {
          source: 'notification',
        },
      }}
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

export default NotificationProfileViews;
