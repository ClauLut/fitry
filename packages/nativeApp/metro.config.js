/**
 * Metro configuration for React Native
 * https://github.com/facebook/react-native
 *
 * @format
 */
/*const path = require('path');

const extraNodeModules = {
  common: path.resolve(__dirname + '/../common/node_modules'),
  root: path.resolve(__dirname + '../../node_modules')
};
const watchFolders = [path.resolve(__dirname + '/../common'), path.resolve(__dirname + '../..')];
const nodeModulesPaths = [path.resolve(path.join(__dirname, './node_modules'))];


//TODO: if watching does not work yet
const currDir = __dirname;
const packageDirs = [];


module.exports = {
  transformer: {
    getTransformOptions: async () => ({
        transform: {
            experimentalImportSupport: true,
            inlineRequires: true,
        },
    }),
  },
  resolver: {
    extraNodeModules,
    nodeModulesPaths
},
  watchFolders,
};*/


const path = require('path');
const { getDefaultConfig } = require('metro-config')

const getWorkspaces = require('get-yarn-workspaces');
const blacklist = require('metro-config/src/defaults/exclusionList');
const workspaces = getWorkspaces(__dirname);

module.exports = (async () => {
  const extraNodeModules = {
    common: path.resolve(__dirname, "/../common/src"),
    'react-native': path.resolve(__dirname, 'packages/nativeApp/node_modules/react-native'),
  }
  let {
    resolver: { sourceExts, assetExts},
  } = await getDefaultConfig();

  assetExts.push('ico');

  return {
    projectRoot: path.resolve('./'),
    transformer: {
      getTransformOptions: async () => ({
        transform: {
          experimentalImportSupport: false,
          inlineRequires: true
        }
      }),
      babelTransformerPath: require.resolve('react-native-svg-transformer')
    },
    resolver: {
      assetExts: assetExts.filter((ext) => ext !== 'svg'),
      sourceExts: [...sourceExts, 'svg', 'cjs'],
      extraNodeModules,
      blacklistRE: blacklist(
        workspaces.map(
          workspacePath =>
            `/${workspacePath.replace(
              /\//g,
              '[/\\\\]'
            )}[/\\\\]node_modules[/\\\\]react-native[/\\\\].*/`
      ),
    ),
    },
    watchFolders: [
      path.resolve(__dirname, 'node_modules'),
      path.resolve(__dirname, "../../node_modules"),
      ...workspaces,
    ],
  }
})
/*
//worked partially before january 4th
module.exports = {
  projectRoot: path.resolve('./'),

  watchFolders: [
    path.resolve(__dirname, 'node_modules'),
    path.resolve(__dirname, "../../node_modules"),
    ...workspaces,
  ],

  resolver: {
    blacklistRE: blacklist(
      workspaces.map(
        workspacePath =>
          `/${workspacePath.replace(
            /\//g,
            '[/\\\\]'
          )}[/\\\\]node_modules[/\\\\]react-native[/\\\\].*/`` /*
      ),
    ),
    extraNodeModules: {
      'react-native': path.resolve(__dirname, 'packages/nativeApp/node_modules/react-native'),
      'common': path.resolve(__dirname, '/../common/src')
    },
    sourceExts: ['js', 'jsx', 'json', 'ts', 'tsx'],
    assetExts: assetExts.filter(ext => ext !== 'svg')
  },
  transformer: {
    babelTransformerPath: require.resolve('react-native-svg-transformer')
  }
};
*/
