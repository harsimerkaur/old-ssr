import React from 'react';

const DiscussionLoader = ({ isAuthenticated }) => (
  <div
    className={
      isAuthenticated
        ? 'col-xs-12 col-sm-9 col-md-9 col-lg-9'
        : 'col-xs-12 col-sm-9 col-md-9 col-lg-9 col-lg-offset-3'
    }
  >
    <div
      className={
        !isAuthenticated
          ? 'col-xs-8 col-sm-8 routing_discussion'
          : 'col-xs-8 col-sm-8'
      }
    >
      <div className="timeline-wrapper">
        <div className="timeline-item">
          <div className="animated-background">
            <div className="background-masker header-top" />
            <div className="background-masker header-left" />
            <div className="background-masker header-right" />
            <div className="background-masker header-bottom" />
            <div className="background-masker subheader-left" />
            <div className="background-masker subheader-right" />
            <div className="background-masker subheader-bottom" />
            <div className="background-masker content-top" />
            <div className="background-masker content-first-end" />
            <div className="background-masker content-second-line" />
            <div className="background-masker content-second-end" />
            <div className="background-masker content-third-line" />
            <div className="background-masker content-third-end" />
          </div>
        </div>
      </div>
    </div>
    <div
      className={
        !isAuthenticated
          ? 'col-xs-4 col-sm-4 routing_discussion'
          : 'col-xs-4 col-sm-4'
      }
    >
      <div className="timeline-wrapper">
        <div className="timeline-item">
          <div className="animated-background">
            <div className="background-masker header-top" />
            <div className="background-masker header-left" />
            <div className="background-masker header-right" />
            <div className="background-masker header-bottom" />
            <div className="background-masker subheader-left" />
            <div className="background-masker subheader-right" />
            <div className="background-masker subheader-bottom" />
            <div className="background-masker content-top" />
            <div className="background-masker content-first-end" />
            <div className="background-masker content-second-line" />
            <div className="background-masker content-second-end" />
            <div className="background-masker content-third-line" />
            <div className="background-masker content-third-end" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default DiscussionLoader;
