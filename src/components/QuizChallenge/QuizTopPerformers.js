import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import ProfilePic from '../ProfilePic';
import { getColor, mediaSizes } from '../../styled/variables';

const TopPerformers = styled.div`
  margin-bottom: 24px;
`;

const TopPerformersText = styled.p`
  font-size: 18px;
  margin-bottom: 8px;
  color: rgb(120, 144, 156);
  font-weight: bold;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding-left: 16px;
  }
`;

const TopPerformerDetails = styled.div`
  padding: 8px 16px;
  width: 100%;
  background: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: ${({ theme }) => getColor(theme).feedCardBoxShadow};
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    border-radius: 0;
  }
`;

const EachDetail = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
`;

const WinnerBadge = styled.img`
  width: 26px;
  height: 26px;
  object-fit: contain;
  position: absolute;
  top: 0;
  right: 0;
`;

const WinnerName = styled.p`
  margin-bottom: 0;
  font-size: 10px;
  font-weight: bold;
  text-align: center;
  color: ${({ theme }) => getColor(theme).text.primary};
  max-width: 10ch;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const SeeAllButton = styled(Link)`
  font-size: 14px;
  font-weight: 600;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  color: ${({ theme }) => getColor(theme).base};
  border: ${({ theme }) => `1px solid ${getColor(theme).base}`};
  border-radius: 4px;
  padding: 4px 8px;
  text-decoration: none;
`;

const QuizTopPerformers = ({
  heading,
  data = [],
  show_see_all_button: showSeeAllButton = false,
}) => {
  const { topPerformerQuiz } = useSelector(store => store.quizReducer);

  return (
    <TopPerformers>
      <TopPerformersText>{heading}</TopPerformersText>
      <TopPerformerDetails>
        {data.map((user, index) => (
          <EachDetail key={user.alternate_username}>
            <ProfilePic
              name={user.display_name}
              url={user.profile_pic}
              alternateUsername={user.alternate_username}
              userWebFullUrl={user.user_web_full_url}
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
            {index === 0 && (
              <WinnerBadge
                src="https://media.curofy.com/e7f4cd025efcbe2d6b6f8c93e83df899.jpg"
                alt="Curofy Quiz Winner badge for Level 1"
              />
            )}
            {index === 1 && (
              <WinnerBadge
                src="https://media.curofy.com/8d6db8b692777ff276bb0b7f017aa7db.jpg"
                alt="Curofy Quiz Winner badge for Level 2"
              />
            )}
            {index === 2 && (
              <WinnerBadge
                src="https://media.curofy.com/06495b4468021c54b2d6bf844ceeb416.jpg"
                alt="Curofy Quiz Winner badge for Level 3"
              />
            )}
            <WinnerName>{user.display_name}</WinnerName>
          </EachDetail>
        ))}
        {showSeeAllButton && (
          <div>
            <SeeAllButton
              to={{
                pathname: `/quizLeaderboard/${topPerformerQuiz}`,
                state: {
                  source: 'quiz_top_performers',
                },
              }}
            >
              See All
            </SeeAllButton>
          </div>
        )}
      </TopPerformerDetails>
    </TopPerformers>
  );
};

export default QuizTopPerformers;
