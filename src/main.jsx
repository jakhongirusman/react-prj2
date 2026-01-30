import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import RouterComp from "./router";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <RouterComp />
    </BrowserRouter>
  </StrictMode>,
);
