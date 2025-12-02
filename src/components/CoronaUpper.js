import React from 'react';
import { useSelector } from 'react-redux';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Wrapper = styled.div`
  background-image: linear-gradient(119deg, #009b86, #006579);
  text-align: center;
  padding: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  @media only screen and (max-width: 767px) {
    flex-direction: column;
  }
`;

const ParaGraph = styled.p`
  font-weight: 400;
  font-size: 16px;
  color: #e4e4e4;
  margin-bottom: 0;
`;

const LinkScript = styled(Link)`
  color: white;
  border: 1px solid rgba(243, 244, 245, 0.2);
  padding: 5px 10px;
  margin-left: 20px;
  display: inline-flex;
  font-weight: 600;
  background: rgba(31, 30, 30, 0.44);
  &:hover {
    color: white;
    font-weight: 600;
  }
  @media only screen and (max-width: 767px) {
    margin-top: 8px;
    margin-left: 0;
  }
`;

const CoronaUpper = () => {
  const { location } = useSelector(store => store.router);

  if (location.pathname.startsWith('/covid-19')) {
    return null;
  }

  return (
    <Wrapper data-scrolling="corona">
      <ParaGraph>
        Get Corona updates only from experts and credible sources
      </ParaGraph>
      <LinkScript to="/covid-19">Explore Now</LinkScript>
    </Wrapper>
  );
};

export default CoronaUpper;
