import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/main.scss";

const raiz = document.getElementById("root");
if (!raiz) throw new Error("No se encontró #root");

createRoot(raiz).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
