const path = require('path');

module.exports = {
  mode: 'development',
  entry: {
    index: './index.ts',
  },
  module: {
    rules: [{
      test: /\.ts$/,
      exclude: /node_modules/,
      loader: 'ts-loader',
    }],
  },
  output: {
    path: path.join(__dirname),
    filename: '[name].js',
    library: 'axios',
    libraryTarget: 'umd',
    libraryExport: 'default',
    globalObject: 'globalThis'
  },
  resolve: {
    extensions: ['.ts', '.js'],
  }
}
