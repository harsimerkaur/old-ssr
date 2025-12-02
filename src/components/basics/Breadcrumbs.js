import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getAPIHost } from '../../helpers/helperFunctions';
import '../../stylesheets/breadcrumbs.scss';

function getLink({ name, title = name, route, getPath = () => route }, source) {
  if (name === 'Home') {
    return (
      <Link
        to={route}
        title="Curofy Home Page"
        className="breadcrumb-item"
        itemProp="item"
        itemID={`${getAPIHost()}${route}`}
        itemScope
        itemType="http://schema.org/Thing"
      >
        <span itemProp="name">{name}</span>
      </Link>
    );
  }
  const toRoute = getPath(route);
  return (
    <Link
      to={{
        pathname: toRoute,
        state: { ...route, source },
      }}
      title={title}
      className="breadcrumb-item"
      itemProp="item"
      itemID={`${getAPIHost()}${toRoute}`}
      itemScope
      itemType="http://schema.org/Thing"
    >
      <span itemProp="name">{name}</span>
    </Link>
  );
}

const Breadcrumbs = ({ navigationLinks = [], source = 'breadcrumbs' }) => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);

  if (navigationLinks.length === 0) {
    return null;
  }
  const allNavigations = [
    { name: 'Home', route: OtpVerified ? '/home' : '/' },
    ...navigationLinks,
  ].filter(x => x.name.length > 0);

  const allNavigationsLength = allNavigations.length;

  function getAllLinks(eachNav, index) {
    return (
      <li
        key={eachNav.name}
        className="breadcrumb-list-item"
        itemProp="itemListElement"
        itemScope
        itemType="http://schema.org/ListItem"
      >
        {getLink(eachNav, source)}
        {index < allNavigationsLength - 1 && (
          <span className="breadcrumb-seperator">&nbsp;&gt;&nbsp;</span>
        )}
        <meta itemProp="position" content={index + 1} />
      </li>
    );
  }

  return (
    <ol
      className="breadcrumbs"
      itemScope
      itemType="http://schema.org/BreadcrumbList"
    >
      {allNavigations.map(getAllLinks)}
    </ol>
  );
};

export default Breadcrumbs;
