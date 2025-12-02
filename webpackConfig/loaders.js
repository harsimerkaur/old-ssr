const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const configConstants = require('./constants');

const generateSourceMap = process.env.OMIT_SOURCEMAP !== 'true';

const tsLoader = {
  test: configConstants.tsRegex,
  loader: require.resolve('ts-loader'),
  exclude: /node_modules/,
};

const babelLoader = {
  test: configConstants.jsRegex,
  exclude: /node_modules/,
  loader: require.resolve('babel-loader'),
};

const scssLoaderClient = {
  test: configConstants.sassRegex,
  use: [
    MiniCssExtractPlugin.loader,
    require.resolve('css-loader'),
    {
      loader: require.resolve('postcss-loader'),
      options: {
        sourceMap: false,
      },
    },
    require.resolve('sass-loader'),
  ],
};

const scssLoaderServer = {
  test: configConstants.sassRegex,
  use: [
    { loader: require.resolve('css-loader'), options: { onlyLocals: true } },
    require.resolve('sass-loader'),
  ],
};

const cssLoaderClient = {
  test: configConstants.cssRegex,
  use: [
    MiniCssExtractPlugin.loader,
    require.resolve('css-loader'),
    {
      loader: require.resolve('postcss-loader'),
      options: {
        sourceMap: generateSourceMap,
      },
    },
  ],
};

const cssLoaderServer = {
  test: configConstants.cssRegex,
  use: [
    { loader: require.resolve('css-loader'), options: { onlyLocals: true } },
  ],
};

const urlLoaderClient = {
  test: /\.(png|jpe?g|gif|svg)$/,
  loader: require.resolve('url-loader'),
  options: {
    limit: 2048,
    name: 'assets/[name].[ext]',
  },
};

const urlLoaderServer = {
  ...urlLoaderClient,
  options: {
    ...urlLoaderClient.options,
    emitFile: false,
  },
};

const fileLoaderClient = {
  exclude: [/\.(js|jsx|ts|tsx|css|mjs|html|ejs|json)$/],
  use: [
    {
      loader: require.resolve('file-loader'),
      options: {
        name: 'assets/[name].[ext]',
      },
    },
  ],
};

const fileLoaderServer = {
  exclude: [/\.(js|tsx|ts|tsx|css|mjs|html|ejs|json)$/],
  use: [
    {
      loader: require.resolve('file-loader'),
      options: {
        name: 'assets/[name].[hash:8].[ext]',
        emitFile: false,
      },
    },
  ],
};

const client = [
  {
    oneOf: [
      tsLoader,
      babelLoader,
      cssLoaderClient,
      scssLoaderClient,
      urlLoaderClient,
      fileLoaderClient,
    ],
  },
];
const server = [
  {
    oneOf: [
      tsLoader,
      babelLoader,
      cssLoaderServer,
      scssLoaderServer,
      urlLoaderServer,
      fileLoaderServer,
    ],
  },
];

module.exports = {
  client,
  server,
};
