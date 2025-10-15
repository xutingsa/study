const path = require("path");
const nodeExternals = require("webpack-node-externals");

module.exports = {
  mode: "development",
  devtool: false,
  entry: "./src/server/index.js",
  watch: true,
  output: {
    filename: "server.js",
    publicPath: "/",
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
        test: /\.css$/,
        // 这里不用MiniCssExtractPlugin.loader， 是因为这个会生成一个css文件， 而服务端不需要这个文件， 只需要类样式名和客户端保持一致就行
        // isomorphic-style-loader 会生成类样式名
        use: ["isomorphic-style-loader", "css-loader?modules"],
      },
      {
        test: /\.(png|jpg|gif|jpeg)$/,
        use: [
          {
            loader: "file-loader",
            options: {
              name: "img/[name].[hash:5].[ext]",
              emitFile: false,  // 不需要生成文件
            },
          },
        ],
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
};
