import React from 'react';
import styled, { css } from 'styled-components';
import ProfilePic from '../ProfilePic';
import FlowerBadge from '../icons/FlowerBadge';
import { getColor, getInvertedTheme, quizYellow } from '../../styled/variables';

const UserRank = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  .top-performer-pic-name-container,
  .top-performer-pic-container {
    margin-right: 12px;
    margin-bottom: 0;
  }
  .top-performer-pic {
    object-fit: cover;
  }
`;

const sharedRankStyles = css`
  width: 32px;
  margin: 0 12px 0 0;
`;

const Badge = styled(FlowerBadge)`
  height: 32px;
  position: relative;
  ${sharedRankStyles};
  text {
    font-size: 24px;
    font-weight: 600;
    fill: ${({ theme }) => getColor(theme).background.paper};
    dominant-baseline: central;
    text-anchor: middle;
  }
`;

const RankNumber = styled.p`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  ${sharedRankStyles};
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const RightSide = styled.div`
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  border-top: ${({ theme }) => `1px solid ${getColor(theme).divider}`};
`;

const UserData = styled.div``;

const Name = styled.p`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin-bottom: 0;
`;

const Specialty = styled.p`
  font-size: 12px;
  color: ${({ theme }) => getColor(theme).text.secondary};
  margin-bottom: 0;
`;

const QuizData = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`;

const Score = styled.p`
  margin-bottom: 0;
  font-size: 14px;
  font-weight: 600;
  color: ${quizYellow};
`;

const Time = styled.p`
  margin-bottom: 0;
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => getInvertedTheme(theme).text.secondary};
`;

const LeaderboardUser = ({ user, index, showQuizData = false }) => (
  <UserRank data-role="user-leaderboard-wrapper">
    {index < 3 ? (
      <Badge rank={index + 1} />
    ) : (
      <RankNumber>{index + 1}</RankNumber>
    )}
    <ProfilePic
      name={user.display_name}
      url={user.profile_pic}
      userWebFullUrl={user.user_web_full_url}
      alternateUsername={user.alternate_username}
      propsForImageContainer={{
        className: 'top-performer-pic-container',
      }}
      propsForImage={{
        className: 'top-performer-pic',
        alt: 'Quiz Top Performers',
      }}
      propsForNameContainer={{
        className: 'top-performer-pic-name-container',
      }}
      propsForName={{
        className: 'top-performer-pic-name',
      }}
    />
    <RightSide>
      <UserData>
        <Name>{user.display_name}</Name>
        <Specialty>{user.specialty}</Specialty>
      </UserData>
      {showQuizData && (
        <QuizData>
          <Score>{user.score}</Score>
          <Time>
            {Math.floor(user.time_taken / 60)}:
            {user.time_taken - Math.floor(user.time_taken / 60) * 60} mins
          </Time>
        </QuizData>
      )}
    </RightSide>
  </UserRank>
);

export default LeaderboardUser;
