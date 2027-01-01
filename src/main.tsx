import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App, { DetachedPanel } from "./App";
import { connectDetachedPanels } from "./lib/detachedPanels";
import { useSkyStore } from "./store/skyStore";
import type { ActivePanelId } from "./types/sky";
import "./styles/index.css";

const panel = new URLSearchParams(window.location.search).get("panel");
connectDetachedPanels(Boolean(panel));
if (panel) void useSkyStore.getState().initSky();
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {panel ? <DetachedPanel id={panel as Exclude<ActivePanelId, null>} /> : <App />}
  </StrictMode>,
);
