const config = require('config');

module.exports = () => {
  const raw = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    ...config,
  };

  // Stringify all values so we can feed into Webpack DefinePlugin
  const stringified = {
    'process.env': Object.keys(raw).reduce((env, key) => {
      env[key] = JSON.stringify(raw[key]);
      return env;
    }, {}),
  };

  return { raw, stringified };
};
