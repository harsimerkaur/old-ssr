import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { routingLinks } from '../../helpers/routing';
import { Mixpanel } from '../../mixpanel';

const TrendingDiseaseTagWrapper = styled.div`
  ${({ clickable }) =>
    clickable &&
    `cursor: pointer;
  `}
`;

const TrendingDiseaseTag = styled.span`
  flex-basis: 50%;
  background: #ffffff;
  border: 1px solid #dbe2ea;
  box-sizing: border-box;
  box-shadow: 0px 1px 2px rgba(44, 39, 56, 0.0001),
    0px 2px 4px rgba(44, 39, 56, 0.08);
  border-radius: 18px;
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  line-height: 18px;
  display: flex;
  align-items: center;
  text-align: center;
  color: #7c9cbf;
  padding: 0.5rem 1.25rem;
  margin: 0.5rem;
  margin-left: 0rem !important;
  ${({ clickable }) =>
    clickable &&
    `&:hover {
    text-decoration: underline;
  }
  `}

  ${({ clickable }) =>
    clickable &&
    `cursor: pointer;
  `}
`;
const ArrowRight = styled.i`
  border: solid #0880ae;
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 0.25rem;
  transform: rotate(-45deg);
  -webkit-transform: rotate(-45deg);
  margin-left: 0.5rem;
  margin-right: 0.25rem;
`;

const DiseaseTag = ({
  diseaseName = '',
  showArrow = true,
  diseaseRoute,
  sourceType, // for mixpanel event
  diseaseId,
}) => {
  const openTrendingDisease = () => {
    if (diseaseRoute) {
      Mixpanel.track('WebDisease', {
        action: 'Topcase',
        screen: sourceType,
        disease_id: diseaseId,
        type: sourceType,
      });
    }
  };

  const { returnedUrl: diseaseRouteUrl } = diseaseRoute
    ? routingLinks(diseaseRoute)
    : { returnedUrl: '' };
  function getTagJSX() {
    if (diseaseRouteUrl) {
      return (
        <Link to={diseaseRouteUrl} onClick={openTrendingDisease}>
          <TrendingDiseaseTagWrapper clickable={diseaseRoute}>
            <TrendingDiseaseTag clickable={diseaseRoute}>
              {diseaseName}
              {showArrow && diseaseRoute && <ArrowRight />}
            </TrendingDiseaseTag>
          </TrendingDiseaseTagWrapper>
        </Link>
      );
    }
    return (
      <TrendingDiseaseTagWrapper clickable={diseaseRoute}>
        <TrendingDiseaseTag clickable={diseaseRoute}>
          {diseaseName}
          {showArrow && diseaseRoute && <ArrowRight />}
        </TrendingDiseaseTag>
      </TrendingDiseaseTagWrapper>
    );
  }

  return getTagJSX();
};
export default DiseaseTag;
