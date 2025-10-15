const path = require("path");
// const nodeExternals = require("webpack-node-externals");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
  mode: "development",
  devtool: 'source-map',
  entry: "./src/client/index.js",
  watch: true,
  output: {
    path: path.resolve(__dirname, "./public"),
    filename: 'js/bundle.[hash:5].js',
    publicPath: '/',
  },
//   target: "node",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
    extensions: [".js", ".jsx", ".css"],
  },
//   externals: [nodeExternals()], // 忽略 node_modules 中的文件, 不需要打包
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, "css-loader?modules"],
      },
      {
        test: /\.(png|jpg|gif|jpeg)$/,
        use: [{
            loader: 'file-loader',
            options: {
                name: 'img/[name].[hash:5].[ext]',
            }
        }],
      },
      {
        test: /\.jsx?$/,
        exclude: /node_modules/, // 不需要解析 node_modules 中的文件
        use: [
          {
            loader: "babel-loader",
            options: {
              presets: ["@babel/preset-react"],
            },
          },
        ],
      },
    ],
  },
  plugins: [
    new CleanWebpackPlugin({
        cleanOnceBeforeBuildPatterns: ["**/*", "!favicon.ico", 'js/*']
    }),
    new MiniCssExtractPlugin({
        filename: 'css/bundle.[hash:5].css',
    }),
  ],
};
