const webpack = require('webpack');
const chalk = require('chalk');

process.env.NODE_CONFIG_ENV = process.env.NODE_ENV;
const config = require('config');

console.log(config.get('STATIC_PATH'));

const webpackConfig = require('../webpackConfig/index.js')('production');
const { logMessage, compilerPromise } = require('./utils');

const build = async () => {
  const [clientConfig, serverConfig] = webpackConfig;
  const multiCompiler = webpack([clientConfig, serverConfig]);

  const clientCompiler = multiCompiler.compilers.find(
    compiler => compiler.name === 'client'
  );
  const clientPromise = compilerPromise('client', clientCompiler);

  const serverCompiler = multiCompiler.compilers.find(
    compiler => compiler.name === 'server'
  );
  const serverPromise = compilerPromise('server', serverCompiler);

  clientCompiler.run((error, stats) => {
    chalk.bgGreen('Client running');
    if (error || stats.hasErrors()) {
      chalk.bgRed('Client End error', stats.compilation);
    } else {
      chalk.bgGreen('No issue, ran Client');
    }
  });

  serverCompiler.run((error, stats) => {
    chalk.bgGreen('Server running');
    if (error || stats.hasErrors()) {
      chalk.bgRed('Server End error', stats.compilation);
    } else {
      chalk.bgGreen('No issue, ran Server');
    }
  });

  try {
    await clientPromise;
    await serverPromise;
    logMessage('Build Script!', 'info');
  } catch (error) {
    chalk.bgRed('Build Script Log error', error);
  }
};

build();
