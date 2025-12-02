import React from 'react';
import styled from 'styled-components';
import { getInvertedTheme } from '../styled/variables';

const Loader = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
  background: ${({ theme }) => getInvertedTheme(theme).background.paper};
  z-index: 20000;
`;

const LoaderWrapper = styled.div`
  height: 100%;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
`;

const Main = styled.div`
  display: block;
  position: relative;
  left: 50%;
  top: 50%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  margin: -75px 0 0 -75px;
  border: 3px solid transparent;
  border-top-color: #007c6b;
  border-left-color: #007c6b;
  animation: spin 2s linear infinite;
  &::before {
    content: '';
    position: absolute;
    top: 5px;
    left: 5px;
    right: 5px;
    bottom: 5px;
    border-radius: 50%;
    border: 3px solid transparent;
    border-top-color: $branding-green-color;
    border-left-color: $branding-green-color;
    animation: spin 3s linear infinite;
  }
  &::after {
    content: '';
    position: absolute;
    top: 15px;
    left: 15px;
    right: 15px;
    bottom: 15px;
    border-radius: 50%;
    border: 3px solid transparent;
    border-top-color: #00c0a6;
    animation: spin 1s linear infinite;
  }
`;

const QuizLoader = () => (
  <Loader>
    <LoaderWrapper>
      <Main />
    </LoaderWrapper>
  </Loader>
);

export default QuizLoader;
