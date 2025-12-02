import React, { useState, useRef, useEffect, Fragment } from 'react';
import { CSSTransition } from 'react-transition-group';
import { fixPage } from '../../helpers/helperFunctions';
import { Mixpanel } from '../../mixpanel';
import '../../stylesheets/sidemenu.scss';

const SideMenu = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const sideMenuRef = useRef(null);

  function openOrCloseMenu(source) {
    Mixpanel.track('WebSideMenu', {
      action: isMenuOpen ? 'close' : 'open',
      source,
    });
    setIsMenuOpen(!isMenuOpen);
  }

  useEffect(() => {
    fixPage(isMenuOpen);
  }, [isMenuOpen]);

  function clickOfMenuWhenOpen(e) {
    if (!sideMenuRef.current.contains(e.target)) {
      openOrCloseMenu('outside-click');
    }
  }

  return (
    <Fragment>
      <div className="website-nav-buttons">
        <button
          type="button"
          className="side-menu-buttons"
          onClick={() => openOrCloseMenu('bars')}
        >
          <div className="side-menu-bar" data-index={1} />
          <div className="side-menu-bar" data-index={2} />
          <div className="side-menu-bar" data-index={3} />
        </button>
      </div>
      <CSSTransition
        in={isMenuOpen}
        classNames="website-side-menu-transition"
        timeout={{ enter: 200, exit: 150 }}
        unmountOnExit
      >
        <div
          role="presentation"
          className="website-side-menu"
          onClick={clickOfMenuWhenOpen}
        >
          <ul className="website-sidebar-list" ref={sideMenuRef}>
            {children}
          </ul>
        </div>
      </CSSTransition>
    </Fragment>
  );
};

export default SideMenu;
