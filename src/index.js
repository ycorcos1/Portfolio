// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";

try {
  const preference = localStorage.getItem("yc-color");
  document.body.classList.toggle(
    "light",
    preference === "light" ||
      (!preference && window.matchMedia("(prefers-color-scheme: light)").matches)
  );
} catch {
  /* Leave the default theme in place when storage is unavailable. */
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </BrowserRouter>
);
