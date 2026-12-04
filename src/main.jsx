// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import ExamTestApp from './ExamTestApp.jsx'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
import React from "react";
import ReactDOM from "react-dom/client";
import ExamTestApp from "../src/ExamTestApp.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ExamTestApp />
    <ThemeToggle />
  </React.StrictMode>
);

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  // Si ya había un service worker y se instala uno nuevo, avisamos para recargar.
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || document.getElementById("update-banner")) return;
    const banner = document.createElement("div");
    banner.id = "update-banner";
    banner.style.cssText =
      "position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:50;" +
      "background:#312e81;color:#fff;padding:12px 16px;border-radius:12px;display:flex;gap:12px;" +
      "align-items:center;justify-content:space-between;font:600 14px system-ui;box-shadow:0 8px 24px rgba(0,0,0,.25)";
    banner.innerHTML = '<span>Hay una versión nueva</span><button style="background:#fff;color:#312e81;border:0;border-radius:8px;padding:6px 12px;font:inherit">Recargar</button>';
    banner.querySelector("button").onclick = () => location.reload();
    document.body.appendChild(banner);
  });
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js"));
}
