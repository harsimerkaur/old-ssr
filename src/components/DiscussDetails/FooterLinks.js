import React from 'react';
import { Link } from 'react-router-dom';
import { routingLinks } from '../../helpers/routing';
import '../../stylesheets/footerlinks.scss';

const FooterLinks = ({
  view_title: viewTitle,
  data = [],
  source = 'footer',
}) => (
  <div className="footer-links-wrapper">
    <h2 className="footer-links-name">{viewTitle}</h2>
    <div className="footer-links-content">
      {data.map(({ name, route }) => {
        const { external, returnedUrl } = routingLinks(route);
        const linkProps = {
          key: route,
          title: name,
          className: 'footer-links-link',
        };

        if (external) {
          return (
            <a
              {...linkProps}
              href={returnedUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {name}
            </a>
          );
        }
        return (
          <Link
            {...linkProps}
            to={{
              pathname: returnedUrl,
              state: { source },
            }}
          >
            {name}
          </Link>
        );
      })}
    </div>
  </div>
);

export default FooterLinks;
