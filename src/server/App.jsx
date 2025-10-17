import React from "react";
// import Home from "@/pages/Home";
import { StaticRouter } from "react-router-dom";
import RouteApp from "@/routes/RouteApp";
import { Provider } from "react-redux";
import store from "../store";

export default function App({ location, context }) {
  // StaticRouter: 静态路由 专门用在服务器端渲染的
  // 它的作用是根据当前的请求路径，渲染对应的组件

  // BrowserRouter是不能用的， 因为它是用在客户端的， 而服务器端是没有DOM的
  return (
    <Provider store={store}>
      <StaticRouter location={location} context={context}>
        <RouteApp />
      </StaticRouter>
    </Provider>
  );
}
