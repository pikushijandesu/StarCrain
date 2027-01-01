import { lazy, StrictMode, Suspense } from "react";
import { invoke } from "@tauri-apps/api/core";
import { createRoot } from "react-dom/client";
import { connectDetachedPanels } from "./lib/detachedPanels";
import { useSkyStore } from "./store/skyStore";
import type { ActivePanelId } from "./types/sky";
import "./styles/index.css";

const App = lazy(() => import("./App"));
const DetachedPanel = lazy(() => import("./DetachedPanel").then((m) => ({ default: m.DetachedPanel })));

const panel = (window as Window & { __STARCRANE_PANEL__?: string }).__STARCRANE_PANEL__
  ?? new URLSearchParams(window.location.search).get("panel");
connectDetachedPanels(Boolean(panel));
if (panel) {
  const id = panel as Exclude<ActivePanelId, null>;
  useSkyStore.getState().openPanel(id);
  useSkyStore.subscribe((state, previous) => {
    if (previous.openPanels.includes(id) && !state.openPanels.includes(id)) {
      void invoke("panel_window_action", { action: "close" }).catch(console.error);
    }
  });
  // The main window supplies live sky data. Load catalog assets only for tools that use them.
  if (["search", "encyclopedia", "polar_align", "variables", "altitude_graph"].includes(panel)) {
    window.setTimeout(() => {
      void invoke<NonNullable<ReturnType<typeof useSkyStore.getState>["staticAssets"]>>("get_sky_static_assets")
        .then((staticAssets) => useSkyStore.setState({ staticAssets })).catch(console.error);
    }, 300);
  }
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense fallback={null}>
      {panel ? <DetachedPanel id={panel as Exclude<ActivePanelId, null>} /> : <App />}
    </Suspense>
  </StrictMode>,
);
