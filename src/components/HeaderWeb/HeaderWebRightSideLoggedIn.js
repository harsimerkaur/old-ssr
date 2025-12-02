import React, { Fragment, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { push } from 'connected-react-router';
import HeaderProfile from './HeaderProfile';
import Notification from '../Notification';
import NotificationCounter from '../Header/NotificationCounter';
import RoundedAdd from '../icons/RoundedAdd';
import {
  doctorCasesRegex,
  specialtyCasesRegex,
  categoryCasesRegex,
} from '../../constants/AppConstants';
import { toggleStartDiscussion } from '../../actions/extras';

function showsStartDiscussion(currentPath) {
  return (
    currentPath.match(doctorCasesRegex) ||
    currentPath.match(specialtyCasesRegex) ||
    currentPath.match(categoryCasesRegex) ||
    currentPath === '/' ||
    currentPath === '/home'
  );
}

const HeaderWebRightSideLoggedIn = () => {
  const [shouldOpenNotifications, setOpenNotifications] = useState(false);
  const dispatch = useDispatch();
  const { location } = useSelector(store => store.router);

  function handleAskQuestionClick() {
    if (showsStartDiscussion(location.pathname)) {
      dispatch(toggleStartDiscussion(true));
    } else {
      dispatch(push('/home'));
    }
  }

  // close the notification dropdown
  function hideNotification(event) {
    if (shouldOpenNotifications) {
      return;
    }
    const notificationNode = document.querySelector(
      '[data-role="notifications"]'
    );
    const isInsideClick = notificationNode
      ? notificationNode.contains(event.target)
      : null;
    if (isInsideClick) {
      const allNotificationLinks = [
        ...document.querySelectorAll('[aria-label="Notifications"] a'),
      ];
      const isLinkClicked =
        allNotificationLinks.filter(a => a.contains(event.target)).length > 0;
      if (!isLinkClicked) {
        return;
      }
    }
    setOpenNotifications(false);
    document.removeEventListener('click', hideNotification);
  }

  // open the notification dropdown
  function showNotification() {
    setOpenNotifications(true);
    setTimeout(() => {
      document.addEventListener('click', hideNotification);
    }, 1000);
  }

  return (
    <Fragment>
      <button
        onClick={handleAskQuestionClick}
        type="button"
        className="header-web-post-case"
      >
        <RoundedAdd />
        Ask a question
      </button>
      <div className="header-web-notification-profile">
        <NotificationCounter
          onClick={showNotification}
          extraClassName="header-web-notification"
        >
          {shouldOpenNotifications && <Notification asDropdown />}
        </NotificationCounter>
        <HeaderProfile />
      </div>
    </Fragment>
  );
};

export default HeaderWebRightSideLoggedIn;
