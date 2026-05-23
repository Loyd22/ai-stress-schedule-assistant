import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.tsx";

// This imports Tailwind CSS into the whole React app.
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);