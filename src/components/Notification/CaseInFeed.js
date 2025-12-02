import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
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
import {
  getDiscussionswithFilters,
  setScrollPosition,
  hinderDiscussionUpdates,
} from '../../actions/discussion';
import { notificationReadClick } from '../../actions/extras';
import { Mixpanel } from '../../mixpanel';

const CaseInFeed = ({
  notification_id: notificationId,
  read,
  icon,
  title1: title,
  message1: message,
  display_pic: displayPictures = [],
  unix_timestamp: unixTimestamp,
  category,
  route_url: routeUrl,
}) => {
  const { location } = useSelector(store => store.router);
  const dispatch = useDispatch();

  function notificationClick() {
    const extractedUrl = routeUrl.split('route://case_in_feed?')[1].split('&');
    const urlParameters = {};
    for (const params of extractedUrl) {
      const [split1, split2] = params.split('=');
      if (split1 === 'additional_discussion_ids') {
        urlParameters[split1] = JSON.stringify([
          parseInt(split2.slice(3, -3), 10),
        ]);
      } else if (split1 === 'position') {
        dispatch(setScrollPosition(parseInt(split2, 10)));
        urlParameters[split1] = split2;
      }
    }
    dispatch(notificationReadClick(notificationId));

    dispatch(
      getDiscussionswithFilters({
        page: 0,
        emptyFeed: true,
        ...urlParameters,
      })
    );
    if (location.pathname.includes('/notification')) {
      dispatch(hinderDiscussionUpdates(true));
    }
    Mixpanel.track('WebNotification', {
      action: 'click',
      notification_click: 'case',
      notification_id: notificationId,
      case_category: typeof category === 'undefined' ? 'no category' : category,
    });
  }

  return (
    <NotificationLink
      to="/home"
      onClick={notificationClick}
      className="notification-in-view"
      read={read}
    >
      <NotificationImage icon={icon} />
      <NotificationData>
        <NotificationHeaderText>{title}</NotificationHeaderText>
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

export default CaseInFeed;
