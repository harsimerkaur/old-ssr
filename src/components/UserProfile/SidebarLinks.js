import React, { Fragment } from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { tabClickAction } from '../../actions/discussion';
import '../../stylesheets/sidebarlinks.scss';

const SidebarLinks = ({ title, allLinks, alignment = 'column' }) => {
  const dispatch = useDispatch();

  function handleLinkClick(tabTrack) {
    dispatch(tabClickAction(tabTrack));
  }

  function getLink(link) {
    const iconAndName = (
      <Fragment>
        {link.icon}
        <span className="sidebar-main-link-name">{link.title}</span>
      </Fragment>
    );

    if (link.asRouteLink) {
      return (
        <NavLink
          key={link.title}
          to={link.route}
          exact
          target={link.isExternal ? '_blank' : '_self'}
          onClick={() => handleLinkClick(link.title)}
          className="sidebar-main-link"
          activeClassName="sidebar-main-link-active"
        >
          {iconAndName}
        </NavLink>
      );
    }

    return (
      <a
        key={link.title}
        href={link.route}
        target={link.isExternal ? '_blank' : '_self'}
        onClick={() => handleLinkClick(link.title)}
        className="sidebar-main-link"
      >
        {iconAndName}
      </a>
    );
  }

  return (
    <nav className="sidebar-main-links-wrapper" data-alignment={alignment}>
      <span className="sidebar-main-title">{title}</span>
      <div className="sidebar-all-links">{allLinks.map(getLink)}</div>
    </nav>
  );
};

export default SidebarLinks;
