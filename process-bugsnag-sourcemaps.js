const { upload } = require('bugsnag-sourcemaps');
const reportBuild = require('bugsnag-build-reporter');
const glob = require('glob');
const fs = require('fs');

process.env.NODE_CONFIG_ENV = process.env.NODE_ENV || 'development';
const config = require('config');
const appVersion = require('./package.json').version;

/**
 * Find all of the map files in ./build
 */
function findSourceMaps(callback) {
  return glob('build/**/*/*.map', callback);
}
/**
 * Uploads the source map with accompanying sources
 * @param sourceMap - single .map file
 * @returns {Promise<string>} - upload to Bugsnag
 */
function uploadSourceMap(sourceMap) {
  const minifiedFile = sourceMap.replace('.map', '');
  const minifiedFileServerPath = `${minifiedFile.split('/')[2]}/${
    minifiedFile.split('/')[3]
  }/${minifiedFile.split('/')[4]}`;

  return upload({
    apiKey: config.get('BUGSNAG_API_KEY'),
    appVersion,
    overwrite: true,
    minifiedUrl: `${config.get('STATIC_PATH')}${minifiedFileServerPath}`,
    sourceMap,
    minifiedFile,
    projectRoot: __dirname,
    uploadSources: true,
  });
}
/**
 * Delete the .map files
 * We do this to protect our source
 * @param files - array of sourcemap files
 */
function deleteFiles(files) {
  files.forEach(file => {
    const path = `${__dirname}/${file}`;
    fs.unlinkSync(path);
  });
}
/**
 * Notifies Bugsnag of the new release
 */
function notifyRelease() {
  reportBuild({
    apiKey: config.get('BUGSNAG_API_KEY'),
    appVersion,
    releaseStage: config.get('BUGSNAG_ENVIRONMENT'),
  })
    .then(() => console.log('Bugsnag build reported'))
    .catch(err => console.log('Reporting Bugsnag build failed', err.messsage));
}
/**
 * Find, upload and delete Source Maps
 */
function processSourceMaps() {
  findSourceMaps((error, files) =>
    Promise.all(files.map(uploadSourceMap))
      .then(() => {
        deleteFiles(files);
        notifyRelease();
      })
      .catch(e => {
        console.log(e);
      })
  );
}
processSourceMaps();
