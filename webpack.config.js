const path = require("path");
const nodeExternals = require("webpack-node-externals");

module.exports = {
  mode: "development",
  devtool: false,
  entry: "./src/server/index.js",
  watch: true,
  output: {
    filename: "server.js",
  },
  target: "node",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
    extensions: [".js", ".jsx", ".css"],
  },
  externals: [nodeExternals()], // 忽略 node_modules 中的文件, 不需要打包
  module: {
    rules: [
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
};
