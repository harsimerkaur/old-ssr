import React from 'react';
import styled from 'styled-components';
import LinkDecider from '../helpers/LinkDecider';
import { getColor, mediaSizes } from '../../styled/variables';

const CountWrapper = styled.div`
  display: flex;
  flex-direction: row;
  padding: 80px;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding: 30px;
    flex-direction: column;
  }
`;

const EachCount = styled(LinkDecider)`
  flex: 1;
  border-radius: 5px;
  border: solid 1px #b0bec5;
  padding: 20px 20px 15px;
  margin: 0 4px;
  display: flex;
  flex-direction: column;
  &:hover {
    border: solid 1px #009fa0;
  }
  @media only screen and (max-width: ${mediaSizes.large}) {
    margin-right: 10px;
    margin-bottom: 10px;
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    margin: 0 0 20px;
  }
`;

const Stats = styled.p`
  font-size: 30px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).base};
  letter-spacing: 1.3px;
`;

const SubText = styled.p`
  font-size: 20px;
  font-weight: 600;
  color: #455a64;
  letter-spacing: 1.3px;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    font-size: 18px;
  }
`;

const Description = styled.p`
  font-size: 14px;
  line-height: 1.5;
  color: #455a64;
  letter-spacing: 1.3px;
  flex: 1;
`;

const LinkText = styled.p`
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 1.3px;
  text-decoration: none;
  color: ${({ theme }) => getColor(theme).base};
  margin-bottom: 0;
  @media only screen and (max-width: ${mediaSizes.large}) {
    margin-bottom: 15px;
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    margin-bottom: 0;
  }
`;

const HomePageCount = ({
  doctorCount,
  cityCount,
  subSpecialtyCount,
  discussionCount,
}) => {
  const COUNTS = [
    {
      stats: `${doctorCount} +`,
      subText: 'Using Curofy',
      description: `Doctors from across 1500 cities use Curofy actively to engage with peers, contribute on real life cases, participate in webinars and keep up to date on medical news.`,
      linkText: 'Join Curofy',
      linkProps: {
        pathname: '/doctor_search',
        search: '?query=doctors',
        state: { source: 'homepage-count' },
      },
    },
    {
      stats: `100 +`,
      subText: 'Specialties',
      description: `Cases and updates from over 100+ specialties and
    sub-specialties are regularly discussed on Curofy.`,
      linkText: 'See All Specialties',
      linkProps: 'https://curofy.com/doctors-directory',
    },
    {
      stats: `${discussionCount} +`,
      subText: 'Medical Case Discussions',
      description: `Over ${doctorCount} doctors are actively discussing more than 12,000
    real life patients every month`,
      linkText: 'Explore Cases',
      linkProps: '/login',
    },
  ];

  return (
    <CountWrapper>
      {COUNTS.map(count => (
        <EachCount key={count.subText} to={count.linkProps}>
          <Stats>{count.stats}</Stats>
          <SubText>{count.subText}</SubText>
          <Description>{count.description}</Description>
          <LinkText>{count.linkText}</LinkText>
        </EachCount>
      ))}
    </CountWrapper>
  );
};

export default HomePageCount;
