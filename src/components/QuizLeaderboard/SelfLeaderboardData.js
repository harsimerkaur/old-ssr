import React from 'react';
import styled from 'styled-components';
import ProfilePic from '../ProfilePic';
import { getColor, quizYellow, getInvertedTheme } from '../../styled/variables';

const Wrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  border-bottom: ${({ theme }) => `8px solid ${getColor(theme).divider}`};
  display: flex;
  align-items: center;
  padding: 14px 12px 14px 0;
  .top-performer-pic-name-container,
  .top-performer-pic-container {
    margin-bottom: 0;
  }
  .top-performer-pic {
    object-fit: cover;
  }
`;

const You = styled.div`
  border-top-right-radius: 2px;
  border-bottom-right-radius: 2px;
  background-color: ${quizYellow};
  padding: 4px;
  font-size: 10px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).background.paper};
  margin-right: 12px;
`;

const UserData = styled.div`
  flex: 1;
  min-width: 0;
  margin: 0 12px;
`;

const Name = styled.h4`
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 2px;
  color: ${({ theme }) => getColor(theme).text.primary};
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
`;

const Extras = styled.h6`
  font-size: 10px;
  color: ${({ theme }) => getColor(theme).text.secondary};
  margin: 0;
`;

const Rank = styled(Extras)`
  font-weight: 600;
`;

const ScoreData = styled.div``;

const Score = styled.h5`
  color: ${quizYellow};
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 2px;
`;

const Time = styled.h6`
  font-size: 10px;
  margin: 0;
  color: ${({ theme }) => getInvertedTheme(theme).text.secondary};
`;

function getTimeTaken(timeTaken) {
  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken - Math.floor(timeTaken / 60) * 60;
  return `${minutes}:${seconds} mins`;
}

const SelfLeaderboardData = ({
  display_name: displayName = '',
  profile_pic: profilePic = '',
  alternate_username: alternateUsername = '',
  user_web_full_url: userWebFullUrl = '',
  leaderboard_rank: leaderboardRank = '',
  rank: quizRank = '',
  score = 0,
  timeTaken = 0,
}) => (
  <Wrapper>
    <You>YOU</You>
    <ProfilePic
      name={displayName}
      url={profilePic}
      userWebFullUrl={userWebFullUrl}
      alternateUsername={alternateUsername}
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
    <UserData>
      <Name>{displayName}</Name>
      <Rank>{leaderboardRank}</Rank>
      <Extras>Your rank {quizRank}</Extras>
    </UserData>
    <ScoreData>
      <Score>Your Score: {score}</Score>
      <Time>Time Taken: {getTimeTaken(timeTaken)}</Time>
    </ScoreData>
  </Wrapper>
);

export default SelfLeaderboardData;
