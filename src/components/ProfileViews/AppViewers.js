import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import DiscussionUserInfo from '../DiscussionUserInfo';
import { getColor } from '../../styled/variables';
import {
  followUserExtrasList,
  unfollowUserExtrasList,
} from '../../actions/extras';
import { Mixpanel } from '../../mixpanel';

const AppViewersCover = styled.div`
  margin-top: 24px;
`;

const AppCountWrapper = styled.p`
  margin-bottom: 28px;
  color: ${({ theme }) => getColor(theme).text.secondary};
  display: flex;
  align-items: center;
`;

const AppCount = styled.span`
  font-size: 18px;
  font-weight: bold;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin-right: 4px;
`;

const UsersWrapper = styled.div`
  display: flex;
  flex-direction: column;
  .discussion-user {
    margin-bottom: 0;
    padding: 0;
  }
`;

const TimeDelta = styled.p`
  text-align: right;
  margin-bottom: 16px;
  font-size: 12px;
  color: ${({ theme }) => getColor(theme).text.secondary};
`;

const AppViewers = ({ appCount, viewers = [] }) => {
  const { profile } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();

  function followUser(uname) {
    dispatch(followUserExtrasList({ uname }, 'profileviews'));
    Mixpanel.track('WebViewedYourProfile', {
      action: 'follow',
      profile_id: uname,
    });
  }

  function unFollowUser(username2) {
    dispatch(
      unfollowUserExtrasList(
        {
          username1: profile.user.username,
          username2,
        },
        'profileviews'
      )
    );
    Mixpanel.track('WebViewedYourProfile', {
      action: 'unfollow',
      profile_id: username2,
    });
  }

  return (
    <AppViewersCover>
      <AppCountWrapper>
        <AppCount>{appCount}</AppCount>
        Doctor{appCount > 1 ? 's' : ''} viewed your profile
      </AppCountWrapper>
      {viewers.slice(0, 4).map(user => {
        return (
          <UsersWrapper key={user.username}>
            <DiscussionUserInfo
              profilePic={user.image}
              displayName={user.name}
              userTagLine={user.searchable_specialty}
              username={user.username}
              alternateUsername={user.alternate_username}
              userWebFullUrl={user.user_web_full_url}
              isFollowing={user.is_following}
              leaderboardLevel={user.leaderboard_level}
              showDeleteDiscussion={false}
              fullname={user.fullname}
              hasBottomBorder={false}
              followUser={() => followUser(user.username)}
              unFollowUser={() => unFollowUser(user.username)}
            />
            <TimeDelta>{user.timedelta}</TimeDelta>
          </UsersWrapper>
        );
      })}
    </AppViewersCover>
  );
};

export default AppViewers;
