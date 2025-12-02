import React from 'react';
import { Helmet } from 'react-helmet';

function NotificationHelmet() {
  return (
    <Helmet>
      <meta charSet="UTF-8" />
      <title>My Notifications | Curofy</title>
      <meta property="og:title" content="My Notifications | Curofy" />
    </Helmet>
  );
}

export default NotificationHelmet;
