const webpack = require('webpack');
const chalk = require('chalk');
const nodemon = require('nodemon');
const webpackConfig = require('../config/index.js')('production');
const paths = require('../config/paths');
const { logMessage, compilerPromise } = require('./utils');

const generateStaticHTML = async () => {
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
};

const build = async () => {
  const [clientConfig, serverConfig] = webpackConfig;

  clientConfig.output.publicPath = `${process.env.HOST}/static/`;
  serverConfig.output.publicPath = `${process.env.HOST}/static/`;

  const multiCompiler = webpack([clientConfig, serverConfig]);

  const clientCompiler = multiCompiler.compilers.find(
    compiler => compiler.name === 'client'
  );
  const serverCompiler = multiCompiler.compilers.find(
    compiler => compiler.name === 'server'
  );

  const clientPromise = compilerPromise('client', clientCompiler);
  const serverPromise = compilerPromise('server', serverCompiler);

  serverCompiler.watch({}, (error, stats) => {
    if (!error && !stats.hasErrors()) {
      console.log(stats.toString(serverConfig.stats));
      return;
    }
    console.error(chalk.red(stats.compilation.errors));
    console.trace();
    console.log('End error');
  });

  clientCompiler.run((error, stats) => {
    if (!error && !stats.hasErrors()) {
      console.log(stats.toString(clientConfig.stats));
      return;
    }
    console.error(chalk.red(stats.compilation));
    console.trace();
    console.log('End error');
  });

  // wait until client and server is compiled
  try {
    await clientPromise;
    await serverPromise;
    await generateStaticHTML();
    logMessage('Done!', 'info');
  } catch (error) {
    logMessage(error, 'error');
  }
};

build();
