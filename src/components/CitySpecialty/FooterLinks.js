import React from 'react';
import { Link } from 'react-router-dom';
import { formLinkFromSpecialtyCity } from './helpers';
import '../../stylesheets/footerlinks.scss';

const FooterLinks = ({ view_title: viewTitle, data, source = 'footer' }) => (
  <div className="footer-links-wrapper">
    <h2 className="footer-links-name">{viewTitle}</h2>
    <div className="footer-links-content">
      {data.map(({ name, route }) => (
        <Link
          to={{
            pathname: formLinkFromSpecialtyCity(route),
            state: { ...route, source },
          }}
          key={name}
          title={name}
          className="footer-links-link"
        >
          {name}
        </Link>
      ))}
    </div>
  </div>
);

export default FooterLinks;
