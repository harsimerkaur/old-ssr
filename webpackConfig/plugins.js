const path = require('path');
const webpack = require('webpack');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ReactLoadableSSRAddon = require('react-loadable-ssr-addon');
const GitRevisionPlugin = require('git-revision-webpack-plugin');
const paths = require('./paths');
const getEnv = require('./env');

const gitRevisionPlugin = new GitRevisionPlugin({
  versionCommand: 'describe --always --tags',
});
const tagVersion = gitRevisionPlugin.version();

const shared = [
  new MiniCssExtractPlugin({
    filename:
      process.env.NODE_ENV === 'development'
        ? '[name].css'
        : '[name].[contenthash].css',
    chunkFilename:
      process.env.NODE_ENV === 'development'
        ? '[id].css'
        : '[id].[contenthash].css',
    ignoreOrder: true,
  }),
];

const prependedAssets =
  process.env.NODE_ENV === 'development' ? '' : `${tagVersion}-`;

let client = [
  new webpack.DefinePlugin(getEnv().stringified),
  new ReactLoadableSSRAddon({
    filename: path.resolve(
      paths.build,
      `${prependedAssets}assets-manifest.json`
    ),
  }),
];
if (process.env.NODE_ENV === 'development') {
  client = [...client, new BundleAnalyzerPlugin()];
}

const server = [new webpack.DefinePlugin(getEnv().stringified)];

module.exports = {
  shared,
  client,
  server,
};
