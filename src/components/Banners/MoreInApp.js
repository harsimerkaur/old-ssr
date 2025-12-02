import React from 'react';
import NewsIcon from '../icons/NewsIcon';
import { SHORT_NEWS_PAGE } from '../../constants/BNCLinks';
import '../../componentcss/moreinapp.css';

const MoreInApp = ({ hideMoreInApp }) => {
  return (
    <div className="more-in-app-component">
      <div className="more-in-app-overlay" onClick={hideMoreInApp} />
      <div className="more-in-app-container">
        <NewsIcon className="more-in-app-news" />
        <div className="more-in-app-description">
          <h3 className="more-in-app-text">
            Faster, Stronger.
            <br />
            There is more in the app.
          </h3>
          <a href={SHORT_NEWS_PAGE} onClick={hideMoreInApp}>
            Open in app
          </a>
        </div>
      </div>
    </div>
  );
};

export default MoreInApp;
