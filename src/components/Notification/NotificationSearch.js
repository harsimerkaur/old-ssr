import React from 'react';
import { useDispatch } from 'react-redux';
import {
  NotificationLink,
  NotificationImage,
  NotificationData,
  NotificationHeaderText,
  NotificationSubContainer,
  NotificationSubImage,
  NotificationText,
  NotificationTimer,
} from './NotificationLink';
import ClampLines from '../../helpers/ClampLines';
import { readNotificationClick } from '../../actions/extras';
import { Mixpanel } from '../../mixpanel';

const NotificationSearch = ({
  notification_id: notificationId,
  read,
  icon,
  title1,
  display_pic: displayPictures = [],
  message1: message,
  unix_timestamp: unixTimestamp,
  category,
}) => {
  const dispatch = useDispatch();

  function notificationClick() {
    dispatch(readNotificationClick(notificationId));
    Mixpanel.track('WebNotification', {
      action: 'click',
      notification_click: 'search',
      notification_id: notificationId,
      case_category: typeof category === 'undefined' ? 'no category' : category,
    });
  }

  return (
    <NotificationLink
      to={{
        pathname: '/doctor_search',
        state: { source: 'notification' },
      }}
      onClick={notificationClick}
      className="notification-in-view"
      read={read}
    >
      <NotificationImage icon={icon} />
      <NotificationData>
        <NotificationHeaderText>{title1}</NotificationHeaderText>
        <NotificationSubContainer>
          {displayPictures.length > 0 &&
            displayPictures.map(({ url }) => (
              <NotificationSubImage key={url} icon={url} />
            ))}
          <NotificationText>
            <ClampLines
              id={notificationId}
              text={message}
              moreText="See More"
            />
          </NotificationText>
        </NotificationSubContainer>
        <NotificationTimer unixTimestamp={unixTimestamp} />
      </NotificationData>
    </NotificationLink>
  );
};

export default NotificationSearch;
