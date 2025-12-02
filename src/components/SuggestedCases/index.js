import React from 'react';
import styled from 'styled-components';
import SuggestedCase from './SuggestedCase';
import { getColor } from '../../styled/variables';
import { componentShadow } from '../../styled/shadows';

const SuggestedCaseWrapper = styled.div`
  border-radius: 4px;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: ${componentShadow};
  border-bottom: 1px solid ${({ theme }) => getColor(theme).divider};
`;

const SuggestedCaseHeading = styled.h3`
  font-size: 18px;
  font-weight: 600;
  padding: 12px;
  margin: 0;
  border-bottom: 1px solid ${({ theme }) => getColor(theme).divider};
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const SuggestedCaseList = styled.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
`;

const SuggestedCases = ({
  suggestions = [],
  discussionInViewId = '',
  sourceType = 'direct',
}) => {
  if (suggestions.length === 0) {
    return null;
  }

  return (
    <SuggestedCaseWrapper>
      <SuggestedCaseHeading>Cases that would interest you</SuggestedCaseHeading>
      <SuggestedCaseList>
        {suggestions.map(suggestedCase => (
          <li key={suggestedCase.discussion_id}>
            <SuggestedCase
              suggestedCase={suggestedCase}
              sourceType={sourceType}
              discussionInViewId={discussionInViewId}
            />
          </li>
        ))}
      </SuggestedCaseList>
    </SuggestedCaseWrapper>
  );
};

export default SuggestedCases;
