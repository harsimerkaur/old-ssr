import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { tabClickAction } from '../../actions/discussion';

const HeaderTabMobile = ({
  toRoute,
  tabTrack,
  tabName,
  conditionCheck = [],
}) => {
  const { location } = useSelector(store => store.router);
  const dispatch = useDispatch();

  function handleLinkClick() {
    dispatch(tabClickAction(tabTrack));
  }

  return (
    <NavLink
      to={toRoute}
      exact
      className={
        conditionCheck.some(element => location.pathname.includes(element))
          ? 'col-xs-4 inactive_tab_more active_button'
          : 'col-xs-4 inactive_tab_more'
      }
      activeClassName="active_button"
      onClick={handleLinkClick}
    >
      <div className="menu-option">
        <span className="menu-bar-text-other">{tabName}</span>
      </div>
    </NavLink>
  );
};

export default HeaderTabMobile;
