import React from 'react';
import styled from 'styled-components';
import TrendingCase from './TrendingCase';
import { getColor } from '../../styled/variables';
import { componentShadow } from '../../styled/shadows';

const TrendingCaseWrapper = styled.div`
  border-radius: 4px;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: ${componentShadow};
  border-bottom: 1px solid ${({ theme }) => getColor(theme).divider};
`;

const TrendingCaseHeading = styled.h3`
  font-size: 18px;
  font-weight: 600;
  padding: 12px;
  margin: 0;
  border-bottom: 1px solid ${({ theme }) => getColor(theme).divider};
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const TrendingCaseList = styled.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
`;

const TrendingCases = ({ trendingCases = [], sourceType = 'direct' }) => {
  if (trendingCases.length === 0) {
    return null;
  }

  return (
    <TrendingCaseWrapper>
      <TrendingCaseHeading>Trending Cases</TrendingCaseHeading>
      <TrendingCaseList>
        {trendingCases.map(trendingCase => (
          <li key={trendingCase.discussion_id}>
            <TrendingCase trendingCase={trendingCase} sourceType={sourceType} />
          </li>
        ))}
      </TrendingCaseList>
    </TrendingCaseWrapper>
  );
};

export default TrendingCases;
