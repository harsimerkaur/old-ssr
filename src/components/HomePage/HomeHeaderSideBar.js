import React, { useState, Fragment, useEffect } from 'react';
import { CSSTransition } from 'react-transition-group';
import Loadable from 'react-loadable';
import styled from 'styled-components';
import HomePageHeader from './HomePageHeader';
import NavBars from '../icons/NavBars';
import { getColor } from '../../styled/variables';
import { fixPage } from '../../helpers/helperFunctions';

const SidebarComponent = Loadable({
  loader: () => import(/* webpackChunkName: "sidebar" */ './SidebarComponent'),
  loading: () => null,
  modules: ['./SidebarComponent'],
  webpack: () => [require.resolveWeak('./SidebarComponent')],
});

const ButtonedTopNavOption = styled.button`
  padding: 12px 20px;
  background: transparent;
  border: 0;
  outline: 0;
  display: flex;
  ${({ isWhiteShown, theme }) =>
    isWhiteShown
      ? `svg { fill: ${getColor(theme).text.secondary}; }`
      : `svg { fill: ${getColor(theme).background.paper}; }`}
`;

const TripleBars = styled(NavBars)`
  height: 15px;
  width: 15px;
`;

const HomeHeaderSideBar = () => {
  const [isSideBarOpen, setSideBarOpen] = useState(false);

  function toggleSidebarHandler(flag) {
    setSideBarOpen(flag);
  }

  useEffect(() => {
    fixPage(isSideBarOpen);
  }, [isSideBarOpen]);

  function onHoverBars() {
    SidebarComponent.preload();
  }

  function onClickBars() {
    toggleSidebarHandler(true);
  }

  function getSidebarJSX(isWhiteShown) {
    // return (
    //   <ButtonedTopNavOption
    //     type="button"
    //     onClick={onClickBars}
    //     onMouseOver={onHoverBars}
    //     isWhiteShown={isWhiteShown}
    //   >
    //     <TripleBars />
    //   </ButtonedTopNavOption>
    // );
  }

  return (
    <Fragment>
      <HomePageHeader getSidebarJSX={getSidebarJSX} />
      <CSSTransition
        in={isSideBarOpen}
        classNames="homepage-side-menu-transition"
        timeout={{ enter: 200, exit: 150 }}
        unmountOnExit
      >
        <SidebarComponent toggleSidebarHandler={toggleSidebarHandler} />
      </CSSTransition>
    </Fragment>
  );
};

export default HomeHeaderSideBar;
