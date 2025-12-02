import React from 'react';
import styled from 'styled-components';
import PeopleImages from './PeopleImages';
import StoreLinks from '../../StoreLinks';
import { getColor, mediaSizes } from '../../../styled/variables';
import '../../../componentcss/notfoundpeople.css';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding-top: 0;
    padding-bottom: 0;
    margin-top: 96px;
  }
  .app-link-container {
    margin-top: 32px;
    text-align: center;
  }
`;

const Header = styled.div`
  color: ${({ theme }) => getColor(theme).text.primary};
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 20px;
  text-align: center;
`;

const Description = styled.p`
  font-size: 16px;
  color: ${({ theme }) => getColor(theme).text.secondary};
  margin-bottom: 32px;
  text-align: center;
`;

const NotFoundPeople = () => (
  <Wrapper className="not-found-people-wrapper">
    <Header>Sync your phonebook to see cases from your contacts</Header>
    <Description>
      We find all your friends and colleague from your contact list who already
      join Curofy.
    </Description>
    <PeopleImages />
    <StoreLinks type="notfound" shouldShowOrImage={false} />
  </Wrapper>
);

export default NotFoundPeople;
