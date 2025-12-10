const webpack = require('webpack');
const path = require('path');

module.exports = function (options) {
  return {
    ...options,
    externals: [
      ...(options.externals || []),
      // Ignore optional dependencies from node-pre-gyp
      'mock-aws-s3',
      'aws-sdk',
      'nock',
    ],
    plugins: [
      ...options.plugins,
      new webpack.IgnorePlugin({
        resourceRegExp: /^(mock-aws-s3|aws-sdk|nock)$/,
      }),
    ],
    module: {
      ...options.module,
      rules: [
        ...(options.module?.rules || []),
        {
          test: /\.html$/,
          use: 'null-loader',
        },
      ],
    },
  };
};
