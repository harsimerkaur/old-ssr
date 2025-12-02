import React from 'react';
import styled from 'styled-components';
import { brandingGreenColor } from '../styled/variables';

const CircularLoader = styled.div`
  border: 3px solid ${brandingGreenColor};
  border-radius: 50%;
  border-top: 3px solid #d0d1d5;
  width: 25px;
  height: 25px;
  -webkit-animation: spin 2s linear infinite; /* Safari */
  animation: spin 2s linear infinite;
`;

const CircularLoaderPlaceholder = () => {
  return <CircularLoader className="circular"></CircularLoader>;
};

export default CircularLoaderPlaceholder;
