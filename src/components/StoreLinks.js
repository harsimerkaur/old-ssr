import React from 'react';
import { useLocation } from 'react-router-dom';
import PlayStore from './icons/PlayStore';
import AppStore from './icons/AppStore';
import { HOME_PAGE } from '../constants/BNCLinks';
import { Mixpanel } from '../mixpanel';
import '../componentcss/store_links.css';

function bncTracking(type) {
  Mixpanel.track('WebBNC', { type });
}

const StoreLinks = ({ type, shouldShowOrImage = true }) => {
  const location = useLocation();
  const { search } = location;
  const searchQuery = new URLSearchParams(search);
  if (
    location.pathname === '/login' &&
    searchQuery.get('utm_medium') == 'pwa'
  ) {
    return null;
  } else if (
    location.pathname !== '/login' ||
    searchQuery.get('utm_medium') !== 'pwa'
  ) {
    return (
      <div className="app-link-container visible-xs">
        {shouldShowOrImage && (
          <img
            src="https://media.curofy.com/bd1c992ad80e07c1ebaf411d27e61c86.jpg"
            className="or-text-image"
            alt="OR sign for App store links at Curofy"
            style={{ marginTop: '20px' }}
          />
        )}
        <div className="store-links__more-text">There is more in the app</div>
        <div className="store-links__unlock-text">
          Unlock the full Curofy experience
        </div>
        <div className="store-links__div">
          <div className="store-links__play-store">
            <a href={HOME_PAGE} onClick={() => bncTracking(type)}>
              <PlayStore />
            </a>
          </div>
          <div className="store-links__app-store">
            <a href={HOME_PAGE} onClick={() => bncTracking(type)}>
              <AppStore />
            </a>
          </div>
        </div>
      </div>
    );
  }
};

export default StoreLinks;
