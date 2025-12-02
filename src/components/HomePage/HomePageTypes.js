import React from 'react';
import styled from 'styled-components';
import { getColor, mediaSizes } from '../../styled/variables';
import { HOMEPAGE_TYPES } from '../../constants/CompanyData';

const Wrapper = styled.div`
  padding: 0 80px 80px;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  @media only screen and (max-width: ${mediaSizes.extraLarge}) {
    border: 1px solid ${({ theme }) => getColor(theme).background.paper};
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding: 0;
  }
`;

const WhatText = styled.p`
  font-size: 34px;
  font-weight: 300;
  line-height: 1.5;
  letter-spacing: 1.4px;
  color: #455a64;
  text-align: center;
  margin-bottom: 30px;
  @media only screen and (max-width: ${mediaSizes.extraLarge}) {
    margin-bottom: 30px;
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    margin-bottom: 30px;
  }
`;

const Features = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding: 0;
    flex-direction: column;
    padding: 0 36px;
  }
`;

const FeatureWrapper = styled.div`
  flex: 0 1 24%;
  border-radius: 5px;
  box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.05);
  padding: 40px 25px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  @media only screen and (max-width: ${mediaSizes.extraLarge}) {
    border-radius: 5px;
    margin: auto;
    margin-top: 20px;
    margin-right: 20px;
  }
  @media only screen and (max-width: ${mediaSizes.large}) {
    margin-top: 20px;
    margin-right: 10px;
    margin-bottom: 10px;
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    margin: 0 0 20px;
  }
`;

const FeatureImage = styled.img`
  width: 92px;
  height: 97px;
  object-fit: contain;
  margin-bottom: 16px;
`;

const FeatureDescription = styled.p`
  flex: 1;
  font-size: 16px;
  text-align: center;
  color: #455a64;
  margin-bottom: 24px;
`;

const FeatureName = styled.p`
  font-size: 24px;
  text-align: center;
  color: #455a64;
  font-weight: 600;
  margin-bottom: 0;
`;

const HomePageTypes = () => (
  <Wrapper>
    <WhatText>
      <b>What</b> is Curofy?
    </WhatText>
    <Features>
      {HOMEPAGE_TYPES.map(eachType => (
        <FeatureWrapper key={eachType.alt}>
          <FeatureImage src={eachType.img} alt={eachType.alt} />
          <FeatureDescription>{eachType.description}</FeatureDescription>
          <FeatureName>{eachType.alt}</FeatureName>
        </FeatureWrapper>
      ))}
    </Features>
  </Wrapper>
);

export default HomePageTypes;
