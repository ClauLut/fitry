// eslint-disable-next-line @typescript-eslint/no-var-requires
const ForkTsCheckerWebpackPlugin = require("fork-ts-checker-webpack-plugin");
const CircularDependencyPlugin = require('circular-dependency-plugin')

// @ts-ignore
import * as fs from "fs";
// @ts-ignore
import HtmlWebpackPlugin from "html-webpack-plugin";
import * as path from "path";
import * as webpack from "webpack";

const config = () => {
  const production = process.env.NODE_ENV === 'production';
  const publicPath = "/";

  const plugins = [
    new webpack.DefinePlugin({
      /*CONFIG_DEV_LOCAL_EXISTS: fs.existsSync(path.resolve(__dirname, "src/config/dev.local.ts")),*/
      /*API_URL: JSON.stringify(process.env.API_URL),*/
      ENVIRONMENT: JSON.stringify(process.env.ENVIRONMENT),
      'process.env': {
        REACT_APP_SUPABASE_ANON_KEY: production ? JSON.stringify(process.env.REACT_APP_SUPABASE_ANON_KEY) : JSON.stringify(process.env.DEVELOPMENT_SUPABASE_ANON_KEY),
        REACT_APP_SUPABASE_URL: production ? JSON.stringify(process.env.REACT_APP_SUPABASE_URL) : JSON.stringify(process.env.DEVELOPMENT_SUPABASE_URL),
        PASSWORD_RESET_REDIRECT_URL: production ? JSON.stringify(process.env.PASSWORD_RESET_REDIRECT_URL) : JSON.stringify(process.env.PASSWORD_RESET_REDIRECT_URL_DEV)
      }
    }),
    new HtmlWebpackPlugin({
      title: 'Fitry',
      template: './src/index.html',
      favicon: "./public/favicon-32x32.png",
      /*templateParameters: {
        isProduction: production,
        environmentValues: environment.map((env) => ({ key: env, value: production ? `$${env}` : process.env[env] })),
      },*/
      hash: true,
    })
  ];
  if (production) {
    plugins.push(
      new webpack.DefinePlugin({
        "process.env.NODE_ENV": JSON.stringify("production"),
      }),
    );
  }
  
  plugins.push(
    new ForkTsCheckerWebpackPlugin({
      eslint: {
        files: "./src/**/*.{ts,tsx,js,jsx,json,css,scss,md}",
      },
    }),
  );

  if (!production) {
    plugins.push(
      new CircularDependencyPlugin({
        // exclude detection of files based on a RegExp
        exclude: /a\.js|node_modules/,
        // include specific files based on a RegExp
        // add errors to webpack instead of warnings
        failOnError: true,
        // allow import cycles that include an asyncronous import,
        // e.g. via import(/* webpackMode: "weak" */ './file.js')
        allowAsyncCycles: false,
        // set the current working directory for displaying module paths
        cwd: process.cwd(),
      })
    )
  }

 
  

  return {
    mode: production ? "production" : "development",
    entry: {
      index: './src/index.tsx'
    },
    module: {
      rules: [
        {
          test: /\.svg$/,
          exclude: path.resolve(__dirname, "../shared/src/assets/"),
          use: [
            {
              loader: "@svgr/webpack",
            },
          ],
        },
        {
          enforce: "pre",
          test: /\.(png|jpg|gif|svg|ico|eot|ttf|woff|woff2|wav)$/,
          loader: "file-loader",
          exclude: path.resolve(__dirname, "../../assets/icons/"),
          options: {
            outputPath: "files/",
            name: "[name].[ext]",
          },
        },
        {
          test: /\.(js|mjs|jsx|ts|tsx)$/,
          exclude: /(node_modules|bower_components)/,
          loader: require.resolve("babel-loader"),
          options: {
            customize: require.resolve("babel-preset-react-app/webpack-overrides"),
            babelrc: false,
            configFile: false,
            presets: [require.resolve("babel-preset-react-app")],
            plugins: [
              [
                require.resolve("babel-plugin-styled-components"),
                {
                  displayName: !production,
                  fileName: !production,
                },
              ],
            ],
            cacheDirectory: ".babelCache",
          },
        },
        {
          test: /\.(js|mjs)$/,
          exclude: /@babel(?:\/|\\{1,2})runtime/,
          loader: require.resolve("babel-loader"),
          options: {
            babelrc: false,
            configFile: false,
            compact: false,
            presets: [[require.resolve("babel-preset-react-app/dependencies"), { helpers: true }]],
            plugins: ["@babel/plugin-transform-flow-strip-types"],
            cacheDirectory: ".babelCache",
            sourceMaps: false,
          },
        },
        {
          test: /\.css?$/,
          use: [{ loader: "style-loader" }, { loader: "css-loader" }],
        },
      ],
    },
    plugins,
    optimization: {
      sideEffects: true,
      usedExports: true,
      splitChunks: {
        chunks: 'all'
      }
    },
    resolve: {
      modules: ["node_modules"],
      descriptionFiles: ["package.json"],
      mainFields: ["browser", "module", "main"],
      extensions: ["*", ".web.js", ".web.jsx", ".web.ts", ".web.tsx", ".js", ".jsx", ".ts", ".tsx"],
      alias: {
        app: path.resolve(__dirname, "src/"),
        shared: path.resolve(__dirname, "../shared/src/"),
      },
    },
    output: {
      path: path.resolve(__dirname, "build"),
      filename: "[name].js",
      chunkFilename: "[id].chunk.js?v=[chunkhash]",
      publicPath,
    },
    
    devServer: {
      onListening: () => {
        // eslint-disable-next-line no-console
        // eslint-disable-next-line no-console
        console.log("Application running....")
      },
      host: "0.0.0.0",
      disableHostCheck: true,
      port: Number(process.env.SITE_PORT!),
  sockPort: process.env.PROXY_PORT,
    contentBase: __dirname,
    historyApiFallback: true,
    headers: {
    "Access-Control-Allow-Origin": "*",
  },
},
};
};

export default config;
