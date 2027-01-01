import { lazy, Suspense } from "react";
import type { ActivePanelId } from "@/types/sky";
const AstroCalculator = lazy(() => import("@/components/panels/AstroCalculator").then(m => ({ default: m.AstroCalculator })));
const AltitudePlanner = lazy(() => import("@/components/panels/AltitudePlanner").then(m => ({ default: m.AltitudePlanner })));
const ClockTimer = lazy(() => import("@/components/panels/ClockTimer").then(m => ({ default: m.ClockTimer })));
const CometSatManager = lazy(() => import("@/components/panels/CometSatManager").then(m => ({ default: m.CometSatManager })));
const DisplaySettings = lazy(() => import("@/components/panels/DisplaySettings").then(m => ({ default: m.DisplaySettings })));
const EclipseFinder = lazy(() => import("@/components/panels/EclipseFinder").then(m => ({ default: m.EclipseFinder })));
const Encyclopedia = lazy(() => import("@/components/panels/Encyclopedia").then(m => ({ default: m.Encyclopedia })));
const FovOverlayPanel = lazy(() => import("@/components/panels/FovOverlayPanel").then(m => ({ default: m.FovOverlayPanel })));
const LocationManager = lazy(() => import("@/components/panels/LocationManager").then(m => ({ default: m.LocationManager })));
const MeteorShowers = lazy(() => import("@/components/panels/MeteorShowers").then(m => ({ default: m.MeteorShowers })));
const MoonCalendar = lazy(() => import("@/components/panels/MoonCalendar").then(m => ({ default: m.MoonCalendar })));
const ObservationData = lazy(() => import("@/components/panels/ObservationData").then(m => ({ default: m.ObservationData })));
const PlanetTools = lazy(() => import("@/components/panels/PlanetTools").then(m => ({ default: m.PlanetTools })));
const PolarAlignment = lazy(() => import("@/components/panels/PolarAlignment").then(m => ({ default: m.PolarAlignment })));
const PrintExport = lazy(() => import("@/components/panels/PrintExport").then(m => ({ default: m.PrintExport })));
const SearchDialog = lazy(() => import("@/components/panels/SearchDialog").then(m => ({ default: m.SearchDialog })));
const SettingsPanel = lazy(() => import("@/components/panels/SettingsPanel").then(m => ({ default: m.SettingsPanel })));
const SimulationControl = lazy(() => import("@/components/panels/SimulationControl").then(m => ({ default: m.SimulationControl })));
const TimeControl = lazy(() => import("@/components/panels/TimeControl").then(m => ({ default: m.TimeControl })));
const TonightGuide = lazy(() => import("@/components/panels/TonightGuide").then(m => ({ default: m.TonightGuide })));
const VariableStars = lazy(() => import("@/components/panels/VariableStars").then(m => ({ default: m.VariableStars })));
const WeatherForecast = lazy(() => import("@/components/panels/WeatherForecast").then(m => ({ default: m.WeatherForecast })));
const IssEarthView = lazy(() => import("@/components/solar3d/IssEarthView").then(m => ({ default: m.IssEarthView })));
const SolarSystem3D = lazy(() => import("@/components/solar3d/SolarSystem3D").then(m => ({ default: m.SolarSystem3D })));
function renderPanelBodyContent(id: Exclude<ActivePanelId, null>) {
  switch (id) {
    case "observation":
      return <ObservationData />;
    case "moon_calendar":
      return <MoonCalendar />;
    case "meteors":
      return <MeteorShowers />;
    case "weather":
      return <WeatherForecast />;
    case "tonight_guide":
      return <TonightGuide />;
    case "polar_align":
      return <PolarAlignment />;
    case "planets":
      return <PlanetTools />;
    case "solar3d":
      return <SolarSystem3D />;
    case "iss_view":
      return <IssEarthView />;
    case "eclipses":
      return <EclipseFinder />;
    case "comets":
      return <CometSatManager />;
    case "fov":
      return <FovOverlayPanel />;
    case "print":
      return <PrintExport />;
    case "altitude_graph":
      return <AltitudePlanner />;
    case "variables":
      return <VariableStars />;
    case "encyclopedia":
      return <Encyclopedia />;
    case "calculator":
      return <AstroCalculator />;
    case "clock":
      return <ClockTimer />;
    case "display":
      return <DisplaySettings />;
    case "time":
      return <TimeControl />;
    case "simulation":
      return <SimulationControl />;
    case "locations":
      return <LocationManager />;
    case "search":
      return <SearchDialog />;
    case "settings":
      return <SettingsPanel />;
  }
}

export function renderPanelBody(id: Exclude<ActivePanelId, null>) { return <Suspense fallback={null}>{renderPanelBodyContent(id)}</Suspense>; }
