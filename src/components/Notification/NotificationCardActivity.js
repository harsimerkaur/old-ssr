import React from 'react';
import styled from 'styled-components';
import ClampLines from '../../helpers/ClampLines';
import { hexToRgb } from '../../styled/helpers';
import { getColor, getInvertedTheme } from '../../styled/variables';

function getStylesAsPerScoreEarned(theme, shouldCheer) {
  if (shouldCheer) {
    return `
      background-color: ${hexToRgb(getColor(theme).base, 0.1)};
      color: #00c438;
      position: relative;
      &::before {
        content: '+';
      }
    `;
  }
  return `
    background-color: ${hexToRgb('#ff8659', 0.2)};
    color: #e16261;
  `;
}

const NotificationWrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  border-bottom: 1px solid
    ${({ theme }) => hexToRgb(getInvertedTheme(theme).text.secondary, 0.7)};
  &:last-of-type {
    border-bottom: none;
  }
`;

const NotificationLeft = styled.div`
  margin-right: 16px;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4px 16px;
  font-weight: bold;
  ${({ theme, shouldCheer }) => getStylesAsPerScoreEarned(theme, shouldCheer)}
`;

const NotificationRight = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  width: 100%;
`;

const NotificationText = styled.div`
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const NotificationSubText = styled(ClampLines)`
  font-size: 0.9em;
  color: ${({ theme }) => getInvertedTheme(theme).text.secondary};
  margin-top: 4px;
`;

const NotificationCardActivity = ({
  score_earned: scoreEarned,
  text,
  sub_text: subText = '',
}) => {
  return (
    <NotificationWrapper>
      <NotificationLeft shouldCheer={scoreEarned > 0}>
        {scoreEarned}
      </NotificationLeft>
      <NotificationRight>
        <NotificationText dangerouslySetInnerHTML={{ __html: text }} />
        {subText.length > 0 && (
          <NotificationSubText id={subText} text={subText} lines={1} />
        )}
      </NotificationRight>
    </NotificationWrapper>
  );
};

export default NotificationCardActivity;
