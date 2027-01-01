import type { SkyFrame } from "@/types/sky";

/** Keep daytime visibility consistent across canvas, WebGL and hit testing. */
export function skyStarVisibility(frame: SkyFrame): number {
  const visibility = frame.sky_palette.star_visibility_factor;
  if (frame.view_mode !== "normal") return visibility;
  const sun = frame.bodies.find((body) => body.id === "sun");
  if (!sun) return visibility;
  const t = Math.max(0, Math.min(1, (sun.alt_deg + 8) / 13));
  return Math.min(visibility, 1 - t * t * (3 - 2 * t));
}
