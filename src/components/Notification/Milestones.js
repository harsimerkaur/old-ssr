import React from 'react';
import styled from 'styled-components';
import NextLeaderboardLevel from './NextLeaderboardLevel';
import NotificationCardActivity from './NotificationCardActivity';
import NotificationCardLevel from './NotificationCardLevel';
import Empty from '../icons/Empty';

const MilestonesNotificationPage = styled.div`
  font-size: 12px;
  > div {
    display: flex;
    padding: 16px;
  }
`;

const Milestones = ({ notificationList = [] }) => {
  if (notificationList.length === 0) {
    return (
      <Empty
        title="You haven’t earned any point yet!"
        subtitle="Upload your Curofy Profile photo to get your first 3 points."
      />
    );
  }
  return (
    <MilestonesNotificationPage>
      {notificationList.map((eachNotif, index) => {
        switch (eachNotif.view_type) {
          case 'next_leaderboard_level':
            return <NextLeaderboardLevel key={index} {...eachNotif} />;
          case 'card_activity':
            return <NotificationCardActivity key={index} {...eachNotif} />;
          case 'card_level':
            return <NotificationCardLevel key={index} {...eachNotif} />;
          default:
            return null;
        }
      })}
    </MilestonesNotificationPage>
  );
};

export default Milestones;
