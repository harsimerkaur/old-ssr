import React, { Fragment } from 'react';
import { Helmet } from 'react-helmet';
import '../componentcss/errorview.css';

const ErrorView = () => {
  if (typeof document !== 'undefined') {
    document.getElementsByTagName('body')[0].style.background = '#fff';
  }

  return (
    <Fragment>
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css?family=Montserrat:200,400,700"
          rel="stylesheet"
        />
        <title>500 Client Error | Curofy</title>
      </Helmet>
      <div id="notfound">
        <div className="notfound">
          <div className="notfound-404">
            <h1>Oops!</h1>
            <h2>Something went wrong</h2>
          </div>
          <a href="https://curofy.com">Go To Homepage</a>
        </div>
      </div>
    </Fragment>
  );
};

export default ErrorView;
