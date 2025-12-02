import React from 'react';
import NotificationCasePost from './NotificationCasePost';
import NotificationNews from './NotificationNews';
import CaseInFeed from './CaseInFeed';
import NotificationProfileViews from './NotificationProfileViews';
import NotificationFollowUser from './NotificationFollowUser';
import NotificationSearch from './NotificationSearch';

function categoriseNotification(data) {
  /* Attach a class "notification-in-view"
  to every notification category so that is can be used to check that 
  it is visible and next api call could be done after that.
  */
  const {
    activity,
    notification_id: notificationId,
    info,
    'x-type': xType,
  } = data;
  let Component = null;
  if (activity === 'comment') {
    Component = NotificationCasePost;
  }
  if (activity === 'cnews_detail') {
    Component = NotificationNews;
  }
  if (activity === 'route' && info.includes('case_in_feed')) {
    Component = CaseInFeed;
  }
  if (activity === 'route' && info.includes('my_profile_views')) {
    Component = NotificationProfileViews;
  }
  if (activity === 'route' && info.includes('follow_invite')) {
    Component = NotificationFollowUser;
  }
  // if (activity === 'profile') {
  //   Component = NotificationFollowing;
  // }
  if (activity === 'search' && xType === 'search') {
    Component = NotificationSearch;
  }
  if (Component) {
    return <Component key={notificationId} {...data} />;
  }
  return null;
}

// first map the data and get all JSX and then remove undefined ones if condition didn't match
function makeNotificationList(notificationListForDate) {
  return notificationListForDate.map(categoriseNotification).filter(Boolean);
}

export default makeNotificationList;
