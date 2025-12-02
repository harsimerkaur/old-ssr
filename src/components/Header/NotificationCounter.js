import React from 'react';
import { useDispatch } from 'react-redux';
import NotificationBell from '../icons/NotificationBell';
import { useCalculateNewNotificationCount } from '../../helpers/appHooks';
import { clearNotificationCount } from '../../actions/notification';
import '../../stylesheets/notificationcounter.scss';

const NotificationCounter = ({
  onClick = () => {},
  extraClassName = '',
  children = null,
  ...restProps
}) => {
  const notificationCount = useCalculateNewNotificationCount();
  const dispatch = useDispatch();

  function handleBellClick() {
    onClick();
    dispatch(clearNotificationCount());
  }

  return (
    <div className={`notification-wrapper ${extraClassName}`}>
      <NotificationBell
        className={`${notificationCount === '' ? '' : 'ring-bell'}`}
        onClick={onClick}
        {...restProps}
      />
      {notificationCount !== '' && (
        <span className="notif-counter" onClick={handleBellClick}>
          {notificationCount}
        </span>
      )}
      {children}
    </div>
  );
};

export default NotificationCounter;
