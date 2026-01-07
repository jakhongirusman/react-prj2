import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import HomePage from "./home";
import AboutComponent from "./about";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div>Hello, React!</div>
    <HomePage />
    <AboutComponent />
  </StrictMode>
);
