import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

const root = document.getElementById("root");
// The production build prerenders the page; keep that markup instead of redrawing it.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
