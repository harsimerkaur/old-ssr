import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { getColor, getInvertedTheme } from '../../styled/variables';

function getBackgroundAsPerTheme({ theme, isSelected }) {
  const actualTheme = getColor(theme);
  const otherTheme = getInvertedTheme(theme);
  return isSelected ? actualTheme.background.paper : otherTheme.text.primary;
}

const TotalViewsSidebar = styled.div`
  border: solid 1px #dedede;
`;

const AppViewsText = styled.p`
  background-color: ${props => getBackgroundAsPerTheme(props)};
  font-size: 14px;
  font-weight: bold;
  color: ${({ theme }) => getColor(theme).text.primary};
  padding: 20px 30px;
  margin-bottom: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  span {
    font-size: 20px;
    color: inherit;
    font-weight: inherit;
    margin-right: 8px;
  }
`;

const SideCounts = ({ webCount, appCount }) => {
  const webRef = useRef(null);
  const [isFirst, setFirst] = useState(true);

  useEffect(() => {
    const appViewers = document.querySelector('[data-role="AppViews"]');
    if (appViewers === null) {
      return;
    }
    appViewers.dataset.viewed = isFirst;
  }, [isFirst]);

  function bottomScroll() {
    setFirst(false);
    webRef.current.scrollIntoView();
  }

  function topScroll() {
    setFirst(true);
  }

  return (
    <TotalViewsSidebar>
      <AppViewsText onClick={topScroll} isSelected={isFirst}>
        <span>{appCount}</span> Profile views from Curofy App
      </AppViewsText>
      <AppViewsText ref={webRef} onClick={bottomScroll} isSelected={!isFirst}>
        <span>{webCount}</span> Profile views from Curofy Web
      </AppViewsText>
    </TotalViewsSidebar>
  );
};

export default SideCounts;
