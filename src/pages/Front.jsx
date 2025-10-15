import React from "react";
import Header from "@/components/Header";
import { renderRoutes } from "react-router-config";

export default function Front({ route }) {
  return (
    <div>
      <Header />
      {/* front组件, 渲染路由， 渲染子路由 */}
      <div style={{ padding: 50 }}>{renderRoutes(route.routes)}</div>
    </div>
  );
}

