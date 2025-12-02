const paths = require('./paths');

module.exports = {
  extensions: ['.ts', '.tsx', '.js', '.css', '.scss'],
  modules: paths.resolveModules,
};
