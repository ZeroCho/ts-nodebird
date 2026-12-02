const path = require('path');

module.exports = {
  mode: 'production',
  entry: {
    index: './axios/index.ts',
  },
  module: {
    rules: [{
      test: /\.ts$/,
      exclude: /node_modules/,
      loader: 'ts-loader',
    }]
  },
  output: {
    path: path.join(__dirname),
    filename: '[name].js',
  },
  resolve: {
    extensions: ['.ts', '.js'],
  }
};
