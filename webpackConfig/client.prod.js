const TerserJSPlugin = require('terser-webpack-plugin');
const OptimizeCSSAssetsPlugin = require('optimize-css-assets-webpack-plugin');
const baseConfig = require('./client.base');

const config = {
  ...baseConfig,
  mode: 'production',
  devtool: 'source-map',
  optimization: {
    ...baseConfig.optimization,
    minimizer: [new TerserJSPlugin({}), new OptimizeCSSAssetsPlugin({})],
  },
};

config.output.filename = 'bundle.[hash:8].js';

module.exports = config;
