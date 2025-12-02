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

const NotificationCasePost = ({
  discussion_hash_id: discussionHashId,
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

  function notificationClick(event) {
    if (discussionHashId) {
      dispatch(readNotificationClick(notificationId));
      Mixpanel.track('WebNotification', {
        action: 'click',
        notification_click: 'case',
        notification_id: notificationId,
        case_category:
          typeof category === 'undefined' ? 'no category' : category,
      });
    } else {
      event.preventDefault();
    }
  }

  return (
    <NotificationLink
      to={{
        pathname: `/discussion/${discussionHashId}`,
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

export default NotificationCasePost;
