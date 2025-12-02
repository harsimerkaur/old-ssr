import React from 'react';
import styled from 'styled-components';
import HomeHelmet from './HomeHelmet';
import HomePageImage from './HomePageImage';
import HomePageCount from './HomePageCount';
import HomePageTypes from './HomePageTypes';
import HomeVideoImage from './HomeVideoImage';
import HomePageNews from './HomePageNews';
import HomePageFooter from './HomePageFooter';
import { useFetchCountingData } from './helpers';
import '../../componentcss/homepage.css';
import '../../componentcss/homepagefades.css';

const Wrapper = styled.div`
  display: block;
  width: 100%;
`;

const HomePage = () => {
  const countData = useFetchCountingData();

  return (
    <Wrapper>
      <HomeHelmet doctorCount={countData.doctorCount} />
      <HomePageImage doctorCount={countData.doctorCount} />
      <HomePageCount {...countData} />
      <HomePageTypes />
      {/* <HomeVideoImage /> */}
      <HomePageNews />
      <HomePageFooter {...countData} />
    </Wrapper>
  );
};

export default HomePage;
