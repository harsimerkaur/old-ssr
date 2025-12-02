import React from 'react';
import styled from 'styled-components';
import { HOMEPAGE_NEWS } from '../../constants/CompanyData';
import { mediaSizes } from '../../styled/variables';

const NewsWrapper = styled.div`
  padding-bottom: 95px;
  background-color: #dcf3f0;
`;

const Heading = styled.h2`
  padding-top: 2vh;
  padding-bottom: 5vh;
  font-size: 40px;
  font-weight: 400;
  text-align: center;
`;

const AllNews = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
`;

const NewsLink = styled.a`
  flex: 0 1 25%;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    width: 50%;
  }
`;

const NewsImage = styled.img`
  width: 100%;
  filter: grayscale(100%);
  transition: all linear 0.3s;
  margin-top: 20px;
  opacity: 0.5;
  &:hover {
    filter: grayscale(0);
    opacity: 1;
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    width: 200px;
  }
`;

function getClassName(index) {
  if (index >= 10) {
    return `animated fadeInRight delay-${index}s`;
  }
  return `animated fadeInRight delay-0${index}s`;
}

const HomePageNews = () => (
  <NewsWrapper>
    <div className="container">
      <Heading>Curofy News</Heading>
      <AllNews>
        {HOMEPAGE_NEWS.map((a, index) => (
          <NewsLink
            key={a.alt}
            href={a.link}
            target="_blank"
            rel="noopener noreferrer"
            className={getClassName(index + 1)}
          >
            <NewsImage src={a.img} alt={a.alt} />
          </NewsLink>
        ))}
      </AllNews>
    </div>
  </NewsWrapper>
);

export default HomePageNews;
