import fs from "fs";

// 把打包后的js文件引入， public/js放的是客户端的代码
export default function() {
  const result = fs
    .readdirSync("./public/js")
    .filter(file => file.endsWith(".js"))
    .map(file => `<script src="./js/${file}"></script>`);
  return result.join("\n");
}
