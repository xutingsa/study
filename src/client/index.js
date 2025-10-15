import React from "react";
import ReactDOM from "react-dom";
import App from "./App";


  // 客户端代码
//   ReactDOM.render(<App />, document.getElementById("root"));
// 渲染服务器端返回的 HTML， 注水
ReactDOM.hydrate(<App />, document.getElementById("root"));

// 为什么不用ReactDOM.render， ReactDOM.render会再次渲染一次， 这个时候服务器给过来的就是渲染好的， 没必要在渲染一次

// ReactDOM.hydrate就不会再渲染一次了， 只会加一些事件
// ReactDOM.hydrate  注水， 往服务器返回的 HTML 中注入一些事件， 注水之后就由客户端接管了