import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import App from "./App";
import TempoHost from "../.tempo/tempo-host";

const isTempoHostRoute = window.location.pathname.startsWith("/tempo-host");

createRoot(document.getElementById("root")!).render(
  isTempoHostRoute ? (
    <TempoHost />
  ) : (
    <StrictMode>
      <App />
    </StrictMode>
  ),
);
