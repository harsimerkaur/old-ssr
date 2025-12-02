import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { Mixpanel } from '../../mixpanel';
import { routingLinks } from '../../helpers/routing';

const GenieComponent = ({
  badge_text: badgeText = '',
  badge_type: badgeType = '',
  resource_web_url: resourceWebUrl = '',
  resource_title: resourceTitle = '',
  resource_icon: resourceIcon = '',
}) => {
  const { returnedUrl, external } = routingLinks(resourceWebUrl);
  function trackMixpanel() {
    Mixpanel.track('WebGenieScreen', {
      screen_name: resourceTitle,
    });
  }

  const resourceJSX = (
    <Fragment>
      <div className="genie-content">
        <img src={resourceIcon} alt={resourceTitle} />
        {resourceTitle}
      </div>
      {badgeType === 'new' && (
        <div className="genie-corner-new">
          <div />
          <span>New</span>
        </div>
      )}
      {badgeType === 'featured' && (
        <div className="genie-corner-featured">
          <div>{badgeText}</div>
        </div>
      )}
    </Fragment>
  );

  if (external) {
    return (
      <a
        href={returnedUrl}
        className="genie-resource"
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackMixpanel}
      >
        {resourceJSX}
      </a>
    );
  }

  return (
    <Link className="genie-resource" to={returnedUrl} onClick={trackMixpanel}>
      {resourceJSX}
    </Link>
  );
};

export default GenieComponent;
