import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import CheckCircle from '../icons/CheckCircle';
import JoinTeam from '../icons/JoinTeam';
import { getColor, airBnbColor } from '../../styled/variables';

const UpperWrapper = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 12px;
`;

const ChallengeIcon = styled.img`
  width: 45px;
  height: 45px;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  border-radius: 100%;
`;

const QuizData = styled.div`
  margin-left: 16px;
  flex: 1;
`;

const QuizTopic = styled.p`
  font-size: 20px;
  font-weight: 600;
  color: ${airBnbColor};
  margin-bottom: 4px;
`;

const QuizSubTopic = styled.p`
  color: #78909c;
  font-size: 14px;
  line-height: 1.4;
  letter-spacing: 0.6px;
  margin-bottom: 0;
`;

const QuizCheckMarkCircle = styled(CheckCircle)`
  margin-left: 8px;
  path:nth-child(2) {
    fill: rgba(0, 155, 134, 0.8);
  }
`;

const QuizDetails = styled.div`
  display: flex;
  padding-left: 61px;
  margin-bottom: 20px;
`;

const DetailsTitle = styled.span`
  color: ${({ theme }) => getColor(theme).text.secondary};
  font-weight: 600;
`;

const QuizSubtitle = styled.p`
  font-size: 12px;
  letter-spacing: 0;
  text-align: left;
  margin-bottom: 0;
`;

const QuizQuestions = styled(QuizSubtitle)`
  color: #45bb8b;
`;

const QuizMarks = styled(QuizSubtitle)`
  color: #638ef8;
  padding-left: 24px;
`;

const QuizFooter = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const LeftSide = styled.div`
  display: flex;
  align-items: center;
`;

const ParticipantsText = styled(Link)`
  margin-bottom: 0;
  color: ${airBnbColor};
  font-size: 14px;
  cursor: pointer;
`;

const Divider = styled.div`
  height: 16px;
  border-right: 1px solid rgb(230, 230, 230);
  margin: 0px 12px;
`;

const ShareText = styled.a`
  margin-bottom: 0;
  color: ${airBnbColor};
  font-size: 14px;
  cursor: pointer;
`;

const RightSide = styled.div`
  display: flex;
  align-items: center;
`;

const ParticpantCount = styled.p`
  margin-bottom: 0;
  color: ${({ theme }) => getColor(theme).text.secondary};
  margin-right: 8px;
  font-size: 14px;
`;

const JoinTeamIcon = styled(JoinTeam)`
  width: 16px;
  height: 14px;
  path {
    fill: ${({ theme }) => getColor(theme).text.secondary};
  }
`;

function getDetailsJSX(detailValue) {
  const [title, value] = detailValue.split(':');
  return (
    <Fragment>
      <DetailsTitle>{title}: </DetailsTitle>
      {value}
    </Fragment>
  );
}

const QuizChallenge = ({
  thumbnail,
  title,
  sub_title1: subTitle1,
  attempted,
  sub_title2: subTitle2,
  participant_count: participantCount,
  quiz_id: quizId,
  share_url: shareUrl,
}) => {
  function seeParticipantData(event) {
    event.stopPropagation();
  }

  function shareQuizClick(event) {
    event.stopPropagation();
  }

  const hasParticipants = !(participantCount === 0);

  return (
    <Fragment>
      <UpperWrapper>
        <ChallengeIcon src={thumbnail} alt={`Curofy Quiz - ${title}`} />
        <QuizData>
          <QuizTopic>{title}</QuizTopic>
          <QuizSubTopic>
            Start this quiz challenge to test your knowledge and learn new
            things.
          </QuizSubTopic>
        </QuizData>
        {attempted && <QuizCheckMarkCircle />}
      </UpperWrapper>
      <QuizDetails>
        <QuizQuestions>{getDetailsJSX(subTitle1)}</QuizQuestions>
        <QuizMarks>{getDetailsJSX(subTitle2)}</QuizMarks>
      </QuizDetails>
      <QuizFooter>
        <LeftSide>
          {hasParticipants && (
            <Fragment>
              <ParticipantsText
                to={{
                  pathname: `/quizLeaderboard/${quizId}`,
                  state: {
                    source: 'quiz_listing',
                  },
                }}
                onClick={seeParticipantData}
              >
                Participants
              </ParticipantsText>
              <Divider />
            </Fragment>
          )}
          <ShareText
            href={`https://www.facebook.com/sharer.php?u=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={shareQuizClick}
          >
            Share
          </ShareText>
        </LeftSide>
        {hasParticipants && (
          <RightSide>
            <ParticpantCount>{participantCount}</ParticpantCount>
            <JoinTeamIcon />
          </RightSide>
        )}
      </QuizFooter>
    </Fragment>
  );
};

export default QuizChallenge;
