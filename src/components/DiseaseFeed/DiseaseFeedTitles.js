import React, { Fragment } from 'react';
import styled from 'styled-components';

const DiseaseTitleHeading = styled.h2`
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 28px;
  color: #091133;
  margin: 0;
`;

const DiseaseTitleSubHeading = styled.span`
  font-style: normal;
  font-weight: normal;
  font-size: 16px;
  line-height: 20px;
  color: #78909c;
  margin: 0 !important;
`;

const DiseaseTitleContainer = styled.div`
  padding: 1rem;
  background-color: #fff;
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  &:first-child {
    margin-top: 0px !important;
  }
`;

const DiseaseFeedTitles = ({ title, diseaseTitle }) => {
  const titleDisplayValuesMapping = {
    RECENT: {
      title: `Recent Cases of ${diseaseTitle}`,
      subTitle: `Browse recently discussed ${diseaseTitle} cases by specialists`,
    },
    TOP: {
      title: `Top Cases of ${diseaseTitle}`,
      subTitle: `Selected by editors, top cases are known for unique problem or best solution`,
    },
    PEOPLE: {
      title: `Top ${diseaseTitle} Doctors on Curofy`,
      subTitle: `Top doctors who continously share their opinions on ${diseaseTitle}`,
    },
  };

  const titleMaping = () => {
    switch (title) {
      case 'Recent cases':
        return titleDisplayValuesMapping.RECENT;
      case 'Top cases':
        return titleDisplayValuesMapping.TOP;
      case 'People':
        return titleDisplayValuesMapping.PEOPLE;
      default:
        return '';
    }
  };

  return (
    <Fragment>
      <DiseaseTitleContainer className="disease-feed-title-container">
        <DiseaseTitleHeading className="disease-feed-title-wrapper">
          {titleMaping().title}
        </DiseaseTitleHeading>
        <DiseaseTitleSubHeading>
          {titleMaping().subTitle}
        </DiseaseTitleSubHeading>
      </DiseaseTitleContainer>
    </Fragment>
  );
};

export default DiseaseFeedTitles;
