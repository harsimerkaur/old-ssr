const webpack = require('webpack');
const chalk = require('chalk');
const nodemon = require('nodemon');

process.env.NODE_CONFIG_ENV = process.env.NODE_ENV;
const config = require('config');

const webpackConfig = require('../webpackConfig/index.js')('production');
const paths = require('../webpackConfig/paths');
const { logMessage, compilerPromise } = require('./utils');

console.log('Trying to start app at port: ', config.get('API_HOST'));

async function generateStaticHTML() {
  const script = nodemon({
    script: `${paths.serverBuild}/server.js`,
    ignore: ['*'],
  });

  script.on('start', () => {
    logMessage('starting nodemon');
  });

  script.on('exit', code => {
    process.exit(code);
  });

  script.on('crash', () => {
    process.exit(1);
  });

  script.on('error', () => {
    logMessage('An error occured. Exiting', 'error');
    process.exit(1);
  });
}

const build = async () => {
  const [, serverConfig] = webpackConfig;

  const multiCompiler = webpack([serverConfig]);

  const serverCompiler = multiCompiler.compilers.find(
    compiler => compiler.name === 'server'
  );
  const serverPromise = compilerPromise('server', serverCompiler);

  serverCompiler.run((error, stats) => {
    chalk.bgGreen('running');
    if (error || stats.hasErrors()) {
      chalk.bgRed('Server End error', stats.compilation);
    } else {
      chalk.bgGreen('No issue, ran Server');
    }
  });

  try {
    await serverPromise;
    await generateStaticHTML();
    logMessage('Server Done!', 'info');
  } catch (error) {
    chalk.bgRed('Server Log error', error);
  }
};

build();
