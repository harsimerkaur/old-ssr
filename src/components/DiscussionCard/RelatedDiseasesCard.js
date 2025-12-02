import React from 'react';
import styled from 'styled-components';

import { getColor } from '../../styled/variables';
import { componentShadow } from '../../styled/shadows';

import DiseaseTag from '../TrendingDiseases/DiseaseTag';

const RelatedDiseasesWrapper = styled.div`
  border-radius: 4px;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: ${componentShadow};
  border-bottom: 1px solid ${({ theme }) => getColor(theme).divider};
  margin-bottom: 1rem;
`;

const RelatedDiseasesHeading = styled.h3`
  font-size: 18px;
  font-weight: 600;
  padding: 12px;
  margin: 0;
  border-bottom: 1px solid ${({ theme }) => getColor(theme).divider};
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const RelatedDiseaseTagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding: 1rem;
`;

const RelatedDiseasesCard = ({ diseaseTags = [], sourceType }) => {
  return (
    <RelatedDiseasesWrapper>
      <RelatedDiseasesHeading>
        Diseases Related to Discussion
      </RelatedDiseasesHeading>
      <RelatedDiseaseTagsContainer>
        {diseaseTags.map(diseaseTag => (
          <DiseaseTag
            key={diseaseTag.tag_id}
            diseaseId={diseaseTag.tag_id}
            diseaseRoute={diseaseTag.tag_route}
            sourceType={sourceType}
            diseaseName={diseaseTag.tag_title}
            showArrow={false}
          />
        ))}
      </RelatedDiseaseTagsContainer>
    </RelatedDiseasesWrapper>
  );
};

export default RelatedDiseasesCard;
