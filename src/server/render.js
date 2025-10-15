import React from "react";
import App from "@/server/App";
// import ReactDom from "react-dom";
import { renderToString } from "react-dom/server";
import getHtml from "./getHtml";

export default (req, res) => {
    const componetHtml = renderToString(<App location={req.url} context={{}} />);
    const html = getHtml(componetHtml);
    res.send(html);
}