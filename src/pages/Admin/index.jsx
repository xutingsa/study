import React from "react";
import { Link } from "react-router-dom";
import { renderRoutes } from "react-router-config";
import Header from "@/components/Header";

export default function Admin({ route }) {
  return (
    <div>
      <Header />
      <h1>后台页面</h1>
      <nav>
        <Link to="/admin/user">用户管理</Link>
        <Link to="/admin/system" style={{ marginLeft: 100 }}>
          系统管理
        </Link>
      </nav>
      {/* admin组件 渲染路由， 渲染子路由 */}
      {renderRoutes(route.routes)}
    </div>
  );
}

