// Shared MapLibre style. The MapTiler key is injected at request time from
// REACT_APP_MAPTILER_KEY (set in .env.local) so it never lives in toner.json.
// Note: it still ends up in the browser bundle, so restrict the key to your
// domains in the MapTiler dashboard.
export const MAP_STYLE = `${process.env.PUBLIC_URL}/toner.json`;

export const MAPTILER_KEY = process.env.REACT_APP_MAPTILER_KEY;

export function transformRequest(url) {
  if (MAPTILER_KEY && url.startsWith("https://api.maptiler.com/")) {
    const sep = url.includes("?") ? "&" : "?";
    return { url: `${url}${sep}key=${MAPTILER_KEY}` };
  }
  return { url };
}

// Keep the map at country / region level: labels stop at states and big
// cities (see toner.json), and nobody needs street-level precision to place a track.
export const MAX_ZOOM = 6;
export const MIN_ZOOM = 0;

// Zoom at which the whole globe fits a width x height box with a small margin.
// With globe projection the sphere's circumference is 512 * 2^zoom px, so its
// radius is 512 * 2^zoom / 2π.
export function fitGlobeZoom(width, height, fill = 0.9) {
  const radius = (fill * Math.min(width, height)) / 2;
  const zoom = Math.log2((2 * Math.PI * radius) / 512);
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));
}
