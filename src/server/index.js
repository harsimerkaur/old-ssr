// import apm from 'elastic-apm-node';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import chalk from 'chalk';
import compression from 'compression';
import { preloadAll } from 'react-loadable';
import { matchPath } from 'react-router-dom';
import rootRoutes from '../routes/rootRoutes';
import serverRenderer from './renderer';
import paths from '../../webpackConfig/paths';
import errorString from './templates/error';
// apm.start({
const apm = require('elastic-apm-node').start({
  // Override service name from package.json
  // Allowed characters: a-z, A-Z, 0-9, -, _, and space
  serviceName: process.env.ELASTIC_APM_SERVICE_NAME,
  // Use if APM Server requires a token
  secretToken: process.env.ELASTIC_APM_SECRET_TOKEN,
  // Set custom APM Server URL (default: http://localhost:8200)
  serverUrl: process.env.ELASTIC_APM_SERVER_URL,
  active: true,
  instrument: true,
});

console.log('apm.isStarted()', apm.isStarted());

const server = express();

server.use(cors());
server.use(bodyParser.json());
server.use(bodyParser.urlencoded({ extended: false }));
server.use(cookieParser());
server.use(compression());

server.get('/status', (req, res) => {
  res.send('Returned from status');
});

server.get('/curofy-94604-sw.js', async (req, res) => {
  res.sendFile(paths.appServiceWorker);
});

server.get('/manifest.json', async (req, res) => {
  res.sendFile(paths.appManifest);
});

server.get('/favicon', async (req, res) => {
  res.sendFile(paths.favicon);
});

server.get('/appletouchicon', async (req, res) => {
  res.sendFile(paths.appletouchicon);
});

server.get('*', async (req, res) => {
  const isCrossFeed = req.url.startsWith('/rg-cross-feed');
  const activeRoute =
    rootRoutes.find(route => matchPath(req.path, route)) || {};
  // start one new transaction for each request.
  const requestPath = Object.keys(activeRoute).length
    ? activeRoute.path
    : req.url;

  const name = `${req.method} ${requestPath}`;
  const type = 'request';
  const trans = apm.startTransaction(name, type);

  // `startSpan` will only return a span if there's an
  // active transaction
  const span = apm.startSpan('SSR GET request', 'http', 'GET');
  const rgAccessToken = req.headers['rg-access-token'] || '';
  const rgRefreshToken = req.headers['rg-refresh-token'] || '';
  const rgUserId = req.headers['rg-user-id'] || '';
  const isRgDefined =
    [rgAccessToken, rgRefreshToken, rgUserId].filter(a => a.length === 0)
      .length === 0;
  const passedRequest = req;

  if (isCrossFeed) {
    if (!isRgDefined) {
      res.send(errorString);
      // res.sendStatus(403);
      return;
    }
  } else {
    const sessionIdHeaders = req.headers['x-sessionid'] || '';
    if (sessionIdHeaders.length > 0) {
      passedRequest.sessionId = sessionIdHeaders;
    }
  }
  console.log('Request GET: ', passedRequest.url);
  try {
    const result = await serverRenderer(passedRequest, res);
    // end the transaction
    trans.end();
    // end the span after we're done loading data from the
    // client
    if (span) span.end();
    if (result === null) {
      res.sendStatus(403);
    } else if (result.status === 301 && result.url) {
      res.set('location', result.url);
      res.status(301).send();
    } else {
      res.send(result);
    }
  } catch (error) {
    apm.captureError(error, {
      custom: {
        url: passedRequest.url,
        method: 'GET',
      },
    });
    console.trace();
    console.log('Some error happened at ', passedRequest.url, 'error: ', error);
    res.send(errorString);
  }
});

server.post('/render', async (req, res) => {
  const request = {
    ...req.body,
    cookies: JSON.parse(req.body.cookies),
    query: JSON.parse(req.body.query),
    sessionId: req.body.session_id,
  };
  const activeRoute =
    rootRoutes.find(route => matchPath(req.path, route)) || {};
  // start one new transaction for each request.
  const requestPath = Object.keys(activeRoute).length
    ? activeRoute.path
    : req.url;
  const name = `${req.method} ${requestPath}`;
  const type = 'request';
  const trans = apm.startTransaction(name, type);

  // `startSpan` will only return a span if there's an
  // active transaction
  const span = apm.startSpan('SSR POST request', 'http', 'POST');

  console.log('Request POST: ', request.url);
  try {
    const result = await serverRenderer(request, res);
    // end the transaction
    trans.end();
    // end the span after we're done loading data from the
    // client
    if (span) span.end();
    res.json({
      html: result,
    });
  } catch (error) {
    apm.captureError(error, {
      custom: {
        url: req.url,
        method: 'POST',
      },
    });
    console.log('Some error happened at ', req.url, 'error: ', error);
    res.json({ html: errorString });
  }
});

server.disable('x-powered-by');

// We tell React Loadable to load all required assets and start listening - ROCK AND ROLL!
preloadAll().then(() => {
  server.listen(process.env.PORT || 3000, () => {
    console.log(
      chalk.blue(`App is running: http://localhost:${process.env.PORT || 3000}`)
    );
  });
});

export default server;
