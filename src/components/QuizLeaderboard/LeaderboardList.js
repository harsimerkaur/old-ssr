import React from 'react';
import styled from 'styled-components';
import LeaderboardUser from './LeaderboardUser';
import { getColor, getInvertedTheme, quizYellow } from '../../styled/variables';

const Wrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  padding: 0 14px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
`;

const Title = styled.h3`
  font-size: 14px;
  font-weight: 600;
  margin: 0;
`;

const Values = styled.div`
  text-align: right;
`;

const Value = styled.h4`
  font-size: 12px;
  font-weight: 600;
`;

const Scores = styled(Value)`
  color: ${quizYellow};
  margin: 0 0 4px;
`;

const Times = styled(Value)`
  color: ${({ theme }) => getInvertedTheme(theme).text.secondary};
  margin: 0;
`;

const Listing = styled.div``;

const LeaderboardList = ({ users = [] }) => {
  return (
    <Wrapper>
      <Header>
        <Title>Top Performers</Title>
        <Values>
          <Scores>Scores</Scores>
          <Times>Time</Times>
        </Values>
      </Header>
      <Listing>
        {users.map((user, index) => (
          <LeaderboardUser
            key={user.display_name}
            user={user}
            index={index}
            showQuizData
          />
        ))}
      </Listing>
    </Wrapper>
  );
};

export default LeaderboardList;
