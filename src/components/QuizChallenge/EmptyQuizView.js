import React from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import PersonEmpty from '../icons/PersonEmpty';
import { getColor, mediaSizes } from '../../styled/variables';
import { hexToRgb } from '../../styled/helpers';
import { setQuizAsSelectedByName } from '../../actions/quiz';

const EmptyWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 32px 0 16px;
`;

const SvgView = styled(PersonEmpty)`
  width: 40%;
  height: auto;
  margin-bottom: 20px;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    width: 80%;
  }
`;

const Heading = styled.h6`
  margin: 0 0 12px;
  color: ${({ theme }) => getColor(theme).text.primary};
  font-weight: 600;
  font-size: 1.6rem;
`;

const RecentButton = styled.button`
  color: ${({ theme }) => getColor(theme).background.paper};
  background-color: ${({ theme }) => getColor(theme).base};
  outline: 0;
  border: 0;
  padding: 8px 12px;
  border-radius: 4px;
  font-weight: 600;
  &:hover {
    color: ${({ theme }) => hexToRgb(getColor(theme).background.paper, 0.9)};
  }
`;

const EmptyQuizView = () => {
  const dispatch = useDispatch();

  function goToRecent() {
    dispatch(setQuizAsSelectedByName('Recent'));
  }

  return (
    <EmptyWrapper>
      <SvgView />
      <Heading>No Completed Quiz</Heading>
      <RecentButton onClick={goToRecent}>Attempt One Now</RecentButton>
    </EmptyWrapper>
  );
};

export default EmptyQuizView;
