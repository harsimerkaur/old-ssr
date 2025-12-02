const chalk = require('chalk');
const nodemon = require('nodemon');

process.env.NODE_CONFIG_ENV = process.env.NODE_ENV;
const config = require('config');

const paths = require('../webpackConfig/paths');
const { logMessage } = require('./utils');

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
  try {
    await generateStaticHTML();
    logMessage('Server started!', 'info');
  } catch (error) {
    chalk.bgRed('Server Log error', error);
  }
};

build();
