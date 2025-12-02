const path = require('path');
const fs = require('fs');
const config = require('config');
const GitRevisionPlugin = require('git-revision-webpack-plugin');

const appDirectory = fs.realpathSync(process.cwd());
const resolveApp = relativePath => path.resolve(appDirectory, relativePath);

const gitRevisionPlugin = new GitRevisionPlugin({
  versionCommand: 'describe --always --tags',
});
const tagVersion = gitRevisionPlugin.version();

function getClientPath() {
  const staticPath = config.get('STATIC_PATH');
  const additionToUrl =
    process.env.NODE_ENV === 'development' ? '' : `${tagVersion}/`;
  return `${staticPath}${additionToUrl}static/`;
}

function getClientBuild() {
  const additionToUrl =
    process.env.NODE_ENV === 'development' ? '' : `${tagVersion}`;
  return `build/client/${additionToUrl}`;
}

const paths = {
  appServiceWorker: resolveApp('public/curofy-94604-sw.js'),
  clientBuild: resolveApp(getClientBuild()),
  serverBuild: resolveApp('build/server'),
  build: resolveApp('build'),
  src: resolveApp('src'),
  srcClient: resolveApp('src/client'),
  srcServer: resolveApp('src/server'),
  publicPath: '/static/',
  clientPath: getClientPath(),
  appManifest: resolveApp('public/manifest.json'),
  favicon: resolveApp('public/favicon.ico'),
  appletouchicon: resolveApp('public/android-chrome-192x192.png'),
};

paths.resolveModules = [
  paths.srcClient,
  paths.srcServer,
  paths.src,
  'node_modules',
];

module.exports = paths;
