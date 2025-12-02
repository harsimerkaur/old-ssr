import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Helmet } from 'react-helmet';
import styled from 'styled-components';
import LoginTasksHeader from './LoginTasksHeader';
import AddNotificationOverlay from '../icons/AddNotificationOverlay';
import { requestPermission } from '../../actions/notification';
import { changeLoginTasksStore } from '../../actions/authentication';
import { getColor, feedCardBorderRadius } from '../../styled/variables';
import { isServer } from '../../constants/AppConstants';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/notificationtask.css';

const Wrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: ${({ theme }) => getColor(theme).feedCardBoxShadow};
  border-radius: ${feedCardBorderRadius};
  overflow-x: hidden;
`;

const TaskBody = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
`;

const StyledOverlay = styled(AddNotificationOverlay)`
  width: 100%;
  text-align: center;
  margin-bottom: 24px;
`;

const TaskTitle = styled.h2`
  font-weight: 600;
  line-height: normal;
  letter-spacing: normal;
  text-align: center;
  color: ${({ theme }) => getColor(theme).text.primary};
  font-size: 20px;
  margin: 0 0 12px;
`;

const TaskDescription = styled.p`
  font-size: 14px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: center;
  color: #455a64;
  margin-bottom: 24px;
`;

const AllowButton = styled.button`
  border-radius: 4px;
  border: 0;
  outline: 0;
  background-color: ${({ theme }) => getColor(theme).base};
  color: ${({ theme }) => getColor(theme).background.paper};
  padding: 16px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
`;

function mixpanelFunction(actionType) {
  Mixpanel.track('WebNotificationTaskScreen', { action: actionType });
}

const NotificationTask = () => {
  const dispatch = useDispatch();

  function changeLoginTasks() {
    dispatch(changeLoginTasksStore(1));
  }

  useEffect(() => {
    if (typeof Notification !== 'undefined') {
      if (Notification.permission === 'default') {
        mixpanelFunction('shown');
      } else {
        changeLoginTasks();
        mixpanelFunction('skip');
      }
    } else {
      changeLoginTasks();
    }
  }, []);

  function onAllowed() {
    changeLoginTasks();
    mixpanelFunction('allow_notification');
  }

  function onBlocked() {
    changeLoginTasks();
    mixpanelFunction('blocked_notification');
  }

  function handleAllowNotification() {
    dispatch(requestPermission(onAllowed, onBlocked));
  }

  if (isServer) {
    return null;
  }

  return (
    <Wrapper className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
      <Helmet>
        <meta charSet="UTF-8" />
        <title>Get Updates & Alerts | Curofy</title>
        <meta property="og:title" content="Get Updates & Alerts | Curofy" />
      </Helmet>
      <LoginTasksHeader
        onNextClick={() => {
          changeLoginTasks();
          mixpanelFunction('next_click');
        }}
      />
      <TaskBody className="notification-task-body">
        <StyledOverlay />
        <TaskTitle>Get Important updates from friends & Colleagues</TaskTitle>
        <TaskDescription>
          Be the first to access latest cases, news and a lot more, by allowing
          desktop notifications.
        </TaskDescription>
        <AllowButton type="button" onClick={handleAllowNotification}>
          Allow Notification
        </AllowButton>
      </TaskBody>
    </Wrapper>
  );
};

export default NotificationTask;
