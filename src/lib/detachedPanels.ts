import { useSkyStore, type SkyState } from "@/store/skyStore";

const sharedKeys = [
  "skyFrame", "locationsList", "comets", "cometsVersion", "satellites", "satellitesVersion",
  "location", "jdUt", "projectionMode", "viewMode", "observerBody", "centerAzDeg", "centerAltDeg",
  "centerRaDeg", "centerDecDeg", "fovDeg", "zoom", "limitingMag", "skyRealismLevel", "refractionEnabled",
  "showBelowHorizon", "layers", "colorPreset", "customColors", "hipsConfig", "landscapeConfig",
  "selectedObject", "selectedMeteorShowerCode", "meteorAnimationEnabled", "meteorShowAllRadiants",
  "meteorRateMultiplier", "fovPresets", "showSatellites", "offlineMode", "simPlaying", "simDirection",
  "simTarget", "simStepMinutes", "simLatStepDeg", "simAzStepDeg", "simLockMode", "simLockTargetId",
  "autoRunRealtime", "trailEnabled", "unitSystem", "angleFormat", "altitudeTargets", "planetTracks",
] as const satisfies readonly (keyof SkyState)[];

export function connectDetachedPanels(detached: boolean): () => void {
  if (typeof BroadcastChannel === "undefined") return () => {};
  const channel = new BroadcastChannel("starcrane-panel-state-v1");
  let receiving = false;
  const snapshot = () => Object.fromEntries(sharedKeys.map((key) => [key, useSkyStore.getState()[key]]));
  channel.onmessage = ({ data }) => {
    if (data?.request && !detached) channel.postMessage({ values: snapshot() });
    if (!data?.values) return;
    const values = Object.fromEntries(sharedKeys.filter((key) => key in data.values).map((key) => [key, data.values[key]]));
    receiving = true;
    try { useSkyStore.setState(detached ? { ...values, initialized: true } : values); } finally { receiving = false; }
  };
  const unsubscribe = useSkyStore.subscribe((state, previous) => {
    if (receiving) return;
    const derived = new Set<string>(["skyFrame", "locationsList", "comets", "cometsVersion", "satellites", "satellitesVersion"]);
    const changes = Object.fromEntries(sharedKeys.filter((key) => (!detached || !derived.has(key)) && state[key] !== previous[key]).map((key) => [key, state[key]]));
    if (Object.keys(changes).length) channel.postMessage({ values: changes });
  });
  if (detached) channel.postMessage({ request: true });
  return () => { unsubscribe(); channel.close(); };
}
