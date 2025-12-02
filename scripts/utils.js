const chalk = require('chalk');

const logMessage = (message, level = 'info') => {
  let color;
  if (level === 'error') {
    color = 'red';
  } else if (level === 'warning') {
    color = 'yellow';
  } else if (level === 'info') {
    color = 'blue';
  } else {
    color = 'white';
  }
  console.log(`[${new Date().toISOString()}]`, chalk[color](message));
};

const compilerPromise = (name, compiler) => {
  return new Promise((resolve, reject) => {
    compiler.hooks.compile.tap(name, () => {
      logMessage(`[${name}] Compiling `);
    });
    compiler.hooks.done.tap(name, stats => {
      if (!stats.hasErrors()) {
        return resolve();
      }
      logMessage(`${name} Compiler stats: ${stats}`);
      return reject(`Failed to compile ${name}`);
    });
  });
};

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const clientOnly = () => process.argv.includes('--client-only');

module.exports = {
  compilerPromise,
  logMessage,
  sleep,
  clientOnly,
};
