import React from "react";
import App from "@/server/App";
// import ReactDom from "react-dom";
import { renderToString } from "react-dom/server";
import getScript from "./getScript";
import getLinks from "./getLinks";


export default (req, res) => {
    const componetHtml = renderToString(<App />);
    const html = `
    <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>SSR</title>
        ${getLinks()}
      </head>
        <body>
          <div id="root">${componetHtml}</div>
          ${getScript()}
        </body>
      </html>
      `;
    res.send(html);
}