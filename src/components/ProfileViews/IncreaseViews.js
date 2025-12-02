import React, { Fragment } from 'react';
import styled from 'styled-components';
import { getColor } from '../../styled/variables';

const POINTS = [
  {
    head: 'Update your profile',
    content:
      'with the latest information to create even more impact to the community',
  },
  {
    head: 'Connect with people',
    content:
      'to grow your network and reach out to the right people in the time of need',
  },
  {
    head: 'Engage with your feed',
    content:
      'to be more visible and remind others about your presence in the community',
  },
];

const HeaderText = styled.h2`
  font-size: 1rem;
  font-weight: bold;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin: 0 0 8px;
`;

const HeaderSubtext = styled.h4`
  font-size: 13px;
  margin: 0 0 24px;
  color: ${({ theme }) => getColor(theme).text.secondary};
`;

const ListWrapper = styled.ul`
  margin-bottom: 32px;
  padding: 0;
`;

const ListItem = styled.li`
  color: ${({ theme }) => getColor(theme).text.secondary};
  font-size: 14px;
  margin-bottom: 16px;
  &::before {
    content: '\\2022'; /* CSS Code/unicode for a bullet */
    color: ${({ theme }) => getColor(theme).text.primary};
    font-weight: bold;
    display: inline-block;
    width: 12px;
  }
  &:last-of-type {
    margin-bottom: 0;
  }
`;

const ListHead = styled.span`
  font-weight: bold;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const AppInstruction = styled.h6`
  color: ${({ theme }) => getColor(theme).text.primary};
  font-weight: bold;
  font-size: 12px;
  margin: 0;
`;

const IncreaseViews = () => (
  <Fragment>
    <HeaderText>Increase your Profile Views</HeaderText>
    <HeaderSubtext>
      Getting more profile views can help you stand out in the community
    </HeaderSubtext>
    <ListWrapper>
      {POINTS.map(({ head, content }) => (
        <ListItem key={head}>
          <ListHead>{head}</ListHead> {content}
        </ListItem>
      ))}
    </ListWrapper>
    <AppInstruction>
      Open your Curofy App and get started with the changes right now
    </AppInstruction>
  </Fragment>
);

export default IncreaseViews;
