// src/index.js  –  React entry point. Don't touch this file.
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";   // Tailwind + custom animations
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);