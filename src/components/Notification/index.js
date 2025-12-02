import React, { useReducer, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import Loadable from 'react-loadable';
import NotificationTabs from './NotificationTabs';
import NotificationLoader from './NotificationLoader';
import NotificationHeader from './NotificationHeader';
import NotificationBody from './NotificationBody';
import {
  useNotificationMounting,
  useGetNotifications,
  getSwitchedTabData,
} from './helpers';
import { getColor } from '../../styled/variables';

const NotificationHelmet = Loadable({
  loader: () =>
    import(/* webpackChunkName: "notifhelmet" */ './NotificationHelmet'),
  loading: () => null,
  modules: ['./NotificationHelmet'],
  webpack: () => [require.resolveWeak('./NotificationHelmet')],
});

function initialState(allTabs) {
  return {
    notificationList: {
      0: {},
      1: {},
      2: {},
    },
    isNextLoading: true,
    hasDataLoaded: false,
    activeTab: allTabs[0],
    notificationTabs: allTabs,
    page: 0,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'SWITCH_TAB': {
      const newTab = action.payload;
      return {
        ...state,
        activeTab: newTab,
        hasDataLoaded: false,
        page: 0,
      };
    }
    case 'FETCH_NOTIFICATIONS': {
      return {
        ...state,
        page: state.page + 1,
        isNextLoading: true,
      };
    }
    case 'GET_NOTIFICATIONS':
      return {
        ...state,
        hasDataLoaded: true,
        isNextLoading: false,
        notificationList: action.payload,
      };
    case 'REMOVE_LOADERS':
      return {
        ...state,
        hasDataLoaded: true,
        isNextLoading: false,
      };
    default:
      return state;
  }
}

const NotificationViewCover = styled.div`
  height: 100vh;
  box-shadow: 0 1px 4px 0 rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
`;

const NotificationFixedCover = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  top: calc(100% + 18px);
  right: -4px;
  z-index: 100;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: 0 20px 60px 0 rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  height: 400px;
  width: 360px;
  &::before {
    content: '';
    width: 0;
    height: 0;
    border: 10px solid transparent;
    border-bottom: 10px solid ${({ theme }) => getColor(theme).background.paper};
    position: absolute;
    top: -17px;
    right: 8px;
    pointer-events: none;
  }
`;

const NotificationListing = styled.div`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  background: ${({ theme }) => getColor(theme).background.paper};
`;

function Notification({ asDropdown = false }) {
  const { notif_tabs: allTabs } = useSelector(
    store => store.notificationReducer
  );
  const [state, redDispatch] = useReducer(reducer, initialState(allTabs));
  const dispatch = useDispatch();
  const {
    activeTab,
    notificationList: notificationListState,
    notificationTabs,
    hasDataLoaded,
    isNextLoading,
  } = state;

  function switchNotificationTab(tab) {
    redDispatch({
      type: 'SWITCH_TAB',
      payload: tab,
    });
    dispatch(getSwitchedTabData(tab));
  }

  useNotificationMounting(asDropdown, activeTab);
  useGetNotifications(redDispatch, state);
  const notificationList = notificationListState[activeTab.type];
  const activeTabName = activeTab.name;

  const WrapperComponent = asDropdown
    ? NotificationFixedCover
    : NotificationViewCover;

  return (
    <WrapperComponent data-role="notifications">
      {asDropdown === false && <NotificationHelmet />}
      <NotificationHeader asDropdown={asDropdown} />
      <NotificationTabs
        notificationTabs={notificationTabs}
        activeTabName={activeTabName}
        switchNotificationTab={switchNotificationTab}
        asDropdown={asDropdown}
      />
      <NotificationListing aria-label="Notifications">
        {hasDataLoaded ? (
          <Fragment>
            <NotificationBody
              notificationList={notificationList}
              activeTabName={activeTabName}
            />
            {isNextLoading && <NotificationLoader />}
          </Fragment>
        ) : (
          <NotificationLoader />
        )}
      </NotificationListing>
    </WrapperComponent>
  );
}

export default Notification;
