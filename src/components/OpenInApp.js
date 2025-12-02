import React from 'react';
import { Mixpanel } from '../mixpanel';
import '../componentcss/openinapp.css';

const bncTracking = type => {
  Mixpanel.track('WebBNC', { type: type });
  return true;
};

const OpenInApp = ({
  full_description,
  bnc_open_app,
  share_info = {},
  type,
}) => (
  <div className="visible-xs">
    <div className="open-in-app--top-banner-div visible-xs">
      {JSON.stringify(full_description).length > 2 ? (
        bnc_open_app ? (
          <a
            href={bnc_open_app}
            className="open-in-app--top-banner"
            onClick={e => bncTracking(type)}
          >
            Open in app
          </a>
        ) : Object.keys(share_info).length > 0 ? (
          <a
            href={share_info.general.url}
            className="open-in-app--top-banner"
            onClick={e => bncTracking(type)}
          >
            Open in app
          </a>
        ) : (
          <a href="#" className="open-in-app--top-banner">
            Open in app
          </a>
        )
      ) : (
        <a href="#" className="open-in-app--top-banner">
          Open in app
        </a>
      )}
    </div>
  </div>
);

export default OpenInApp;
