import fs from 'fs';
import GitRevisionPlugin from 'git-revision-webpack-plugin';
import * as React from 'react';
import { renderToString } from 'react-dom/server';
import Helmet from 'react-helmet';
import { Capture } from 'react-loadable';
import { getBundles } from 'react-loadable-ssr-addon';
import { Provider } from 'react-redux';
import { matchPath, StaticRouter } from 'react-router-dom';
import { ServerStyleSheet } from 'styled-components';
import {
  alreadyLoggedInUserWork,
  getRgSession,
  serverSessionIdWork,
} from '../actions/authentication';
import { getQuizChallenges } from '../actions/quiz';
import createReduxStore from '../createStore';
import ReduxApp from '../ReduxApp';
import rootRoutes from '../routes/rootRoutes';
import getHTML from './HTML';

const gitRevisionPlugin = new GitRevisionPlugin({
  versionCommand: 'describe --always --tags',
});
const tagVersion = gitRevisionPlugin.version();

const REDIRECTION_URL = {
  discussion: 'discussion',
  doctorProfile: 'doctorProfile',
};

async function constructStore(req) {
  const {
    url: requestURL,
    cookies,
    path,
    sessionId: requestSession = null,
  } = req;

  let sessionId = requestSession;
  // Create a store (with a memory history) from our current url
  const { store } = createReduxStore(requestURL);

  const isCrossFeed = req.url.startsWith('/rg-cross-feed');

  const rgAccessToken = req.headers['rg-access-token'] || '';
  const rgRefreshToken = req.headers['rg-refresh-token'] || '';
  const rgUserId = req.headers['rg-user-id'] || '';
  const isRgDefined =
    [rgAccessToken, rgRefreshToken, rgUserId].filter(a => a.length === 0)
      .length === 0;

  if (isCrossFeed) {
    if (isRgDefined) {
      sessionId = await store.dispatch(getRgSession(req.headers));
    }

    if (sessionId === null) {
      return null;
    }
  }

  let OtpVerified =
    'OtpVerified' in cookies && JSON.parse(cookies.OtpVerified) === true;

  /*
  if server comes with a session id, login with that
  no need to check if the session id is valid or not even, just call the api
  */

  if (sessionId !== null) {
    await store.dispatch(serverSessionIdWork(sessionId));
    OtpVerified = store.getState().authenticationReducer.OtpVerified;
  } else if (OtpVerified) {
    await store.dispatch(alreadyLoggedInUserWork(true, cookies));
  }

  OtpVerified = store.getState().authenticationReducer.OtpVerified;

  // TODO: Remove after testing. Shifted to header component.
  // Filters not required on landing and login page.
  // if (requestType === 'GET' && req.url !== '/login' && req.url !== '/') {
  //   /* filters required for discussion feed */
  //  await store.dispatch(getAndUpdateFiltersForWeb(cookies));
  // }

  // quiz challenges are always required so that we don't mess up the whole store process
  if (OtpVerified && path.startsWith('/quiz')) {
    await store.dispatch(getQuizChallenges());
    return store;
  }

  const activeRoute = rootRoutes.find(route => matchPath(path, route)) || {};

  if (Object.keys(activeRoute).length === 0) {
    return store;
  }

  if (
    activeRoute.path &&
    activeRoute.path === '/:alternate_username' &&
    !path.startsWith('/dr')
  ) {
    return store;
  }

  // this is what gives the preloaded effect
  const canFetch = activeRoute.isPremiumContent ? OtpVerified : true;
  if (activeRoute.fetchInitialData && canFetch) {
    await store.dispatch(activeRoute.fetchInitialData(req));
  }
  return store;
}

function getFileData() {
  const filePrepend =
    process.env.NODE_ENV === 'development' ? '' : `${tagVersion}-`;
  return new Promise((resolve, reject) => {
    fs.readFile(
      `build/${filePrepend}assets-manifest.json`,
      'utf8',
      (err, data) => {
        if (err) {
          reject(err);
        } else {
          resolve(data);
        }
      }
    );
  });
}

function handleUrlRedirection(store, req) {
  // Check if request url contains discussion in 1st path param.
  // If yes then get check second path param if it is not
  // hyphen seperated then redirect to URL: discussion/discussion_hash_id.

  const setOfPaths = new Set(req.path.split('/'));
  const arrayOfPaths = Array.from(setOfPaths);
  let arrayPathLastSegmentSplit = [];
  let urlRedirectFor = ''; // handle url redirection for disucssion and doctor profile.

  if (arrayOfPaths && arrayOfPaths.length) {
    // Check if url redirection required.
    // If url is hostname/druniquename
    if (arrayOfPaths.length === 2 && arrayOfPaths[1].startsWith('dr')) {
      urlRedirectFor = REDIRECTION_URL.doctorProfile;
      // else If url is discussion/discussionUniqueId.
      // If first param is discussion and second param has hyphen separated string
    } else if (arrayOfPaths.length === 3 && arrayOfPaths[1] === 'discussion') {
      arrayPathLastSegmentSplit = [...arrayOfPaths[2].split('-')];
      if (arrayPathLastSegmentSplit && arrayPathLastSegmentSplit.length === 1) {
        urlRedirectFor = REDIRECTION_URL.discussion;
      }
    }
  }
  switch (urlRedirectFor) {
    case REDIRECTION_URL.discussion: {
      let discussionHashId = '';
      const { discussionHash = {} } = store.getState().discussionReducer;
      let redirectDiscussionUrl = false;
      let discussionData = {};

      if (discussionHash && Object.keys(discussionHash).length) {
        discussionData = discussionHash[arrayOfPaths[2]];
        if (Object.keys(discussionData).length) {
          discussionHashId = discussionData.discussion_hash_id;
        }
        // if discussion store has discussion hash value then redirect url to /discussion/discussion_hash_id.
        if (
          discussionHashId &&
          discussionData &&
          Object.keys(discussionData).length
        ) {
          redirectDiscussionUrl = true;
        }
      }
      if (discussionHashId == arrayOfPaths[2]) {
        return {
          url: '',
        };
      }
      if (redirectDiscussionUrl) {
        return {
          url: `/discussion/${discussionHashId}`,
        };
      }
      return {
        url: '',
      };
    }
    case REDIRECTION_URL.doctorProfile: {
      const { userDetailsHash } = store.getState().discussionReducer;
      let userData = {};
      if (
        userDetailsHash &&
        userDetailsHash[arrayOfPaths[1]] &&
        Object.keys(userDetailsHash[arrayOfPaths[1]]).length
      ) {
        userData = userDetailsHash[arrayOfPaths[1]];
      }
      if (userData && Object.keys(userData).length) {
        return {
          url: `/doctor/${userData.user_web_full_url}`,
        };
      }
      return {
        url: '',
      };
    }
    default:
      return {
        url: '',
      };
  }
}

async function serverRenderer(req, res) {
  const storePromise = constructStore(req);
  const filePromise = getFileData();

  const [store, manifestFile] = await Promise.all([storePromise, filePromise]);

  const { url } = handleUrlRedirection(store, req);
  if (url) {
    return { url, status: 301 };
  }

  if (store === null) {
    return null;
  }

  const manifest = JSON.parse(manifestFile);
  const routerContext = {};
  const reactLoadableModules = [];
  const sheet = new ServerStyleSheet(); // <-- creating out stylesheet

  const content = renderToString(
    sheet.collectStyles(
      <Capture report={m => reactLoadableModules.push(m)}>
        <Provider store={store}>
          <StaticRouter location={req.url} context={routerContext}>
            <ReduxApp userAgent={req.headers['user-agent']} />
          </StaticRouter>
        </Provider>
      </Capture>
    )
  );

  // getting all the tags from the sheet
  const styledComponents = sheet.getStyleTags();
  // We need to tell Helmet to compute the right meta tags, title, and such
  const helmet = Helmet.renderStatic();

  let modulesToBeLoaded = [...manifest.entrypoints, ...reactLoadableModules];
  // Dont know why this filtering of DiscussionComponent is required
  if (process.env.NODE_ENV === 'production') {
    modulesToBeLoaded = modulesToBeLoaded.filter(
      a => a !== './DiscussionComponent'
    );
  }

  const bundles = getBundles(manifest, modulesToBeLoaded);

  const styles = bundles.css || [];
  const components = bundles.js || [];

  const stringifiedStore = JSON.stringify(store.getState()).replace(
    /</g,
    '\\u003c'
  );

  if (routerContext.url) {
    // If context has a url property, then we need to handle a redirection in Redux Router
    res.writeHead(301, {
      Location: routerContext.url,
    });
    res.end();
    return;
  }

  return getHTML(
    helmet,
    content,
    styledComponents,
    stringifiedStore,
    components,
    styles,
    tagVersion,
    req
  );
}

export default serverRenderer;
