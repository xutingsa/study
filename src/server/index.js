import render from "./render";
import express from "express";


// const express = require("express");

const app = express();

// 静态资源目录, 访问这个目录下的文件，会直接返回文件内容
app.use(express.static("./public"));

// 所有路由都返回相同的 HTML 内容
app.get("*", (req, res) => {
  render(req, res);
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
