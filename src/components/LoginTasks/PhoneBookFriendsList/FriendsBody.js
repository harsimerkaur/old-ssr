import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CSSTransition } from 'react-transition-group';
import styled from 'styled-components';
import FollowedPhoneBookFriend from './FollowedPhoneBookFriend';
import NotFoundPeople from './NotFoundPeople';
import DiscussionUserInfo from '../../DiscussionUserInfo';
import {
  followUserWithUsername,
  followAllPhoneBookFriends,
} from '../../../actions/logintasks';
import { changeLoginTasksStore } from '../../../actions/authentication';
import { getColor, mediaSizes } from '../../../styled/variables';

const FriendsListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding-bottom: 0;
  background-color: ${({ theme }) => getColor(theme).divider};
`;

const FriendsList = styled.div`
  overflow: scroll;
  overflow: -moz-scrollbars-none;
  padding-bottom: 0;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    height: 70vh;
  }
`;

const EachPerson = styled.div`
  position: relative;
  display: flex;
  width: 100%;
  .discussion-user {
    width: 100%;
    margin-right: -100%;
    will-change: transform;
  }

  &:nth-last-of-type(1) .discussion-user {
    border: none;
    padding: 0;
  }

  .profile-pic-option-name {
    padding-top: 0;
    height: 48px;
    width: 48px;
    line-height: 48px;
    margin-right: 12px;
    font-size: 18px;
  }

  &:first-of-type {
    margin-top: 12px;
  }
`;

const FollowAll = styled.button`
  padding: 16px;
  background: ${({ theme }) => getColor(theme).base};
  color: ${({ theme }) => getColor(theme).background.paper};
  font-size: 18px;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
  border: 0;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
  }
`;

const CenterContent = styled.div`
  @media only screen and (max-width: ${mediaSizes.medium}) {
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
`;

function FriendsBody({ mixpanelFunction }) {
  const { phoneBookList } = useSelector(store => store.loginTasksReducer);
  const dispatch = useDispatch();

  function followUser(username) {
    dispatch(followUserWithUsername(username));
    mixpanelFunction('follow');
  }

  function followAllFriends() {
    dispatch(followAllPhoneBookFriends());
    dispatch(changeLoginTasksStore(0));
    mixpanelFunction('follow_all');
  }

  if (phoneBookList.length === 0) {
    return (
      <CenterContent>
        <NotFoundPeople />
      </CenterContent>
    );
  }

  return (
    <FriendsListWrapper>
      <FriendsList className="phonebook-friends-body">
        {phoneBookList.map(user => (
          <EachPerson key={user.username}>
            <CSSTransition
              in={!user.is_following}
              timeout={{ enter: 0, exit: 500 }}
              classNames="dialog-one"
              unmountOnExit
            >
              <DiscussionUserInfo
                profilePic={user.image}
                displayName={user.name}
                userTagLine={user.tag_line}
                username={user.username}
                alternateUsername={user.alternate_username}
                userWebFullUrl={user.user_web_full_url}
                isFollowing={false}
                leaderboardLevel={user.leaderboard_level}
                showDeleteDiscussion={false}
                followUser={() => followUser(user.username)}
                fullname={user.fullname}
              />
            </CSSTransition>
            <CSSTransition
              in={user.is_following}
              timeout={{ enter: 700, exit: 0 }}
              classNames="dialog-two"
              unmountOnExit
            >
              <FollowedPhoneBookFriend {...user} />
            </CSSTransition>
          </EachPerson>
        ))}
      </FriendsList>
      <FollowAll type="button" onClick={followAllFriends}>
        Follow All
      </FollowAll>
    </FriendsListWrapper>
  );
}

export default FriendsBody;
