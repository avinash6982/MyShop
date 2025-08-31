const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');

module.exports = {
  mode: 'development',
  entry: './index.web.js',
  output: {
    path: path.resolve(__dirname, 'web-build'),
    filename: 'bundle.js',
    publicPath: '/',
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'web-build'),
    },
    compress: true,
    port: 3000,
    hot: true,
    historyApiFallback: true,
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              ['@babel/preset-env', {
                targets: {
                  browsers: ['last 2 versions', 'not dead']
                }
              }],
              ['@babel/preset-react', {
                runtime: 'automatic'
              }],
              '@babel/preset-typescript',
            ],
            plugins: [
              '@babel/plugin-transform-runtime'
            ],
          },
        },
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/,
        type: 'asset/resource',
      },
    ],
  },
  resolve: {
    alias: {
      'react-native$': 'react-native-web',
      // Use web-compatible reanimated mock
      'react-native-reanimated': path.resolve(__dirname, 'src/utils/reanimated.web.ts'),
      // Use custom AsyncStorage mock for web
      '@react-native-async-storage/async-storage': path.resolve(
        __dirname,
        'src/utils/asyncStorage.web.ts',
      ),
      // Fix process/browser resolution
      'process/browser': require.resolve('process/browser'),
    },
    extensions: [
      '.web.js',
      '.web.ts',
      '.web.tsx',
      '.js',
      '.ts',
      '.tsx',
      '.json',
    ],
    fallback: {
      // Add fallbacks for Node.js modules
      crypto: false,
      stream: false,
      buffer: false,
      fs: false,
      path: false,
      os: false,
      util: false,
    },
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './web/index.html',
      inject: true,
    }),
    // Define process.env and other globals
    new webpack.DefinePlugin({
      'process.env': JSON.stringify({
        NODE_ENV: process.env.NODE_ENV || 'development',
        PLATFORM: 'web',
      }),
      'process.platform': JSON.stringify('web'),
      'process.version': JSON.stringify('16.0.0'),
      // Define React Native globals
      __DEV__: JSON.stringify(true),
      __METRO_GLOBAL_PREFIX__: JSON.stringify(''),
      global: 'globalThis',
      // Define process for Redux Toolkit
      'process.browser': JSON.stringify(true),
    }),
    // Provide process polyfill
    new webpack.ProvidePlugin({
      process: 'process/browser',
    }),
  ],
};