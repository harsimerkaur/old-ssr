import React from 'react';
import styled from 'styled-components';
import { getColor, mediaSizes } from '../../styled/variables';
import { componentShadow } from '../../styled/shadows';
import DiseaseTag from './DiseaseTag';

const TrendingDiseasesWrapper = styled.div`
  border-radius: 4px;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: ${componentShadow};
  border-bottom: 1px solid ${({ theme }) => getColor(theme).divider};
  margin-bottom: 1rem;
`;

const TrendingDiseasesHeading = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin: 0;
  color: ${({ theme }) => getColor(theme).text.primary};
`;
const TrendingDiseasesSubHeading = styled.h4`
  font-size: 14px;
  font-weight: normal;
  margin: 0.5rem 0 0.25rem 0;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const TrendingDiseaseTagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding: 1rem;
  ${({ scrollable }) =>
    scrollable &&
    `@media only screen and (max-width: ${mediaSizes.medium}) {
    overflow-y: scroll;
    max-height: 11rem;
  }`}
`;

const TrendingDiseasesCardHeader = styled.div`
  border-bottom: 1px solid ${({ theme }) => getColor(theme).divider};
  padding: 12px;
`;

const TrendingDiseasesCard = ({
  trendingDiseases = [],
  sourceType = 'diseasePage', // for mixpanel event.
  title = 'Trending Diseases',
  subTitle = '',
}) => {
  if (trendingDiseases.length === 0) {
    return null;
  }

  return (
    <TrendingDiseasesWrapper>
      <TrendingDiseasesCardHeader>
        <TrendingDiseasesHeading>{title}</TrendingDiseasesHeading>
        {subTitle && (
          <TrendingDiseasesSubHeading>{subTitle}</TrendingDiseasesSubHeading>
        )}
      </TrendingDiseasesCardHeader>
      <TrendingDiseaseTagsContainer scrollable={sourceType === 'Disease-404'}>
        {trendingDiseases.map(trendingDisease => (
          <DiseaseTag
            key={trendingDisease.tag_id}
            diseaseId={trendingDisease.tag_id}
            diseaseRoute={trendingDisease.route_url}
            sourceType={sourceType}
            diseaseName={trendingDisease.title1}
          />
        ))}
      </TrendingDiseaseTagsContainer>
    </TrendingDiseasesWrapper>
  );
};

export default TrendingDiseasesCard;
