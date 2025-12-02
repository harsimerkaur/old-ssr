import React from 'react';
import { hydrate } from 'react-dom';
import { Provider } from 'react-redux';
import { ConnectedRouter } from 'connected-react-router';
import { preloadReady } from 'react-loadable';
import Bugsnag from '@bugsnag/js';
import BugsnagPluginReact from '@bugsnag/plugin-react';
import createReduxStore from '../createStore';
import ReduxApp from '../ReduxApp';
import * as serviceWorker from './serviceWorker';
import ErrorView from './ErrorView';
import { getBugsnagEnvConfig } from '../helpers/helperFunctions';
import { version } from '../../package.json';

const { store, history } = createReduxStore();
const polyfills = [];
if (
  !window.fetch ||
  !('entries' in Array.prototype) ||
  !('from' in Array) ||
  !('find' in Array.prototype) ||
  !('findIndex' in Array.prototype) ||
  !('includes' in Array.prototype) ||
  !('keys' in Array.prototype) ||
  !('values' in Array.prototype) ||
  // OBJECTS
  !('assign' in Object) ||
  !('entries' in Object) ||
  !('values' in Object) ||
  // STRINGS
  !('endsWith' in String.prototype) ||
  !('includes' in String.prototype) ||
  !('startsWith' in String.prototype)
) {
  polyfills.push(
    import(/* webpackChunkName: "polyfill-fetch" */ './polyfills')
  );
}

Bugsnag.start({
  apiKey: getBugsnagEnvConfig().BUGSNAG_API_KEY,
  releaseStage: getBugsnagEnvConfig().BUGSNAG_ENVIRONMENT,
  appType: 'web',
  collectUserIp: true,
  maxEvents: 50,
  appVersion: version,
  enabledReleaseStages: ['production'],
  plugins: [new BugsnagPluginReact()],
});
const ErrorBoundary = Bugsnag.getPlugin('react').createErrorBoundary(React);

const Application = (
  <Provider store={store}>
    <ConnectedRouter history={history}>
      <ErrorBoundary FallbackComponent={ErrorView}>
        <ReduxApp userAgent={navigator.userAgent} />
      </ErrorBoundary>
    </ConnectedRouter>
  </Provider>
);

const root = document.getElementById('root');
Promise.all(polyfills)
  .then(() => {
    window.onload = () => {
      preloadReady().then(() => {
        hydrate(Application, root, () => console.log('hydrate'));
      });
    };
  })
  .catch(error => {
    console.error('Failed fetching polyfills', error);
  });

serviceWorker.register();
