/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('metro-config').MetroConfig}
 */

const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const path = require('path');

const projectRoot = __dirname;

const config = {
  resolver: {
    extraNodeModules: {
      '@src': path.resolve(projectRoot, 'src'),
      '@assets': path.resolve(projectRoot, 'assets'),
      '@components': path.resolve(projectRoot, 'src/components'),
    },
  },
  watchFolders: [path.resolve(projectRoot, 'src')],
};

module.exports = mergeConfig(getDefaultConfig(projectRoot), config);
