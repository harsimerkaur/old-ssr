import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import {
  getNotifications,
  clearNotificationCount,
} from '../../actions/notification';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { isInViewport } from '../../helpers/helperFunctions';
import { Mixpanel } from '../../mixpanel';

function findNotificationInView() {
  const allNotifications = document.querySelectorAll('.notification-in-view');
  const allNotificationsListLength = allNotifications.length;
  if (allNotificationsListLength > 0) {
    if (isInViewport(allNotifications[allNotificationsListLength - 1])) {
      return true;
    }
  }
  return false;
}

/*
If from desktop and not as a dropdown, redirect to /
*/
export function useNotificationMounting(asDropdown, activeTab) {
  const isMobileViewport = useIsMobile();
  const dispatch = useDispatch();

  useEffect(() => {
    if (isMobileViewport === false && asDropdown === false) {
      dispatch(push('/home'));
    } else {
      dispatch(getNotifications(activeTab.type));
      dispatch(clearNotificationCount());
      Mixpanel.track('WebNotification', {
        action: 'shown',
        tab: activeTab.name,
      });
    }
  }, []);
}

export function getSwitchedTabData({ name, type: tabType }) {
  return dispatch => {
    const allNotifications = document.querySelector(
      '[aria-label="Notifications"]'
    );
    if (allNotifications === null) {
      return;
    }
    allNotifications.scrollTo(0, 0);
    dispatch(getNotifications(tabType));
    Mixpanel.track('WebNotification', {
      action: 'click',
      tab: name,
    });
  };
}

export function useGetNotifications(redDispatch, state) {
  const { emptyNotif, newNotifications = {} } = useSelector(
    store => store.notificationReducer
  );
  const dispatch = useDispatch();

  useEffect(() => {
    function fetchNotifications() {
      redDispatch({
        type: 'FETCH_NOTIFICATIONS',
      });
      dispatch(getNotifications(state.activeTab.type, state.page + 1, false));
      document
        .querySelector('[aria-label="Notifications"]')
        .removeEventListener('scroll', handleScrolling);
    }

    function handleScrolling() {
      if (findNotificationInView()) {
        if ('requestAnimationFrame' in window) {
          window.requestAnimationFrame(() => {
            fetchNotifications();
          });
        } else {
          fetchNotifications();
        }
      }
    }

    if (
      emptyNotif === false &&
      Object.keys(newNotifications[state.activeTab.type]).length === 0
    ) {
      return;
    }

    const notificationsListing = document.querySelector(
      '[aria-label="Notifications"]'
    );
    if (notificationsListing === null) {
      return;
    }
    if (emptyNotif) {
      redDispatch({
        type: 'REMOVE_LOADERS',
      });
      notificationsListing.removeEventListener('scroll', handleScrolling);
    } else {
      redDispatch({
        type: 'GET_NOTIFICATIONS',
        payload: newNotifications,
      });
      notificationsListing.addEventListener('scroll', handleScrolling);
      handleScrolling();
    }
  }, [emptyNotif, newNotifications]);
}
