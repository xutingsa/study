import fs from "fs";

// 把打包后的js文件引入， public/js放的是客户端的代码
export default function() {
  const result = fs
    .readdirSync("./public/css")
    .filter(file => file.endsWith(".css"))
    .map(file => `<link rel="stylesheet" href="./css/${file}">`);
  return result.join("\n");
}
