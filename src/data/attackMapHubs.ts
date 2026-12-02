export type AttackHub = {
  id: string;
  label: string;
  continent: string;
  lat: number;
  lon: number;
};

export const MAP_WIDTH = 1000;
export const MAP_HEIGHT = 500;

/** Equirectangular projection into public/maps/world-outline.svg viewBox. */
export function projectHub(lat: number, lon: number) {
  const x = ((lon + 180) / 360) * MAP_WIDTH;
  const y = ((90 - lat) / 180) * MAP_HEIGHT;
  return { x, y };
}

/**
 * City hubs with accurate lat/lon; render via projectHub() against the
 * equirectangular world silhouette (viewBox 0 0 1000 500).
 */
export const attackMapHubs: AttackHub[] = [
  // Asia
  { id: "jakarta", label: "Jakarta", continent: "Asia", lat: -6.2, lon: 106.8 },
  { id: "singapore", label: "Singapore", continent: "Asia", lat: 1.35, lon: 103.8 },
  { id: "tokyo", label: "Tokyo", continent: "Asia", lat: 35.7, lon: 139.7 },
  { id: "seoul", label: "Seoul", continent: "Asia", lat: 37.6, lon: 127.0 },
  { id: "beijing", label: "Beijing", continent: "Asia", lat: 39.9, lon: 116.4 },
  { id: "mumbai", label: "Mumbai", continent: "Asia", lat: 19.1, lon: 72.9 },
  { id: "bangkok", label: "Bangkok", continent: "Asia", lat: 13.8, lon: 100.5 },
  { id: "dubai", label: "Dubai", continent: "Asia", lat: 25.2, lon: 55.3 },
  // Oceania
  { id: "sydney", label: "Sydney", continent: "Oceania", lat: -33.9, lon: 151.2 },
  { id: "auckland", label: "Auckland", continent: "Oceania", lat: -36.8, lon: 174.8 },
  // Africa
  { id: "cairo", label: "Cairo", continent: "Africa", lat: 30.0, lon: 31.2 },
  { id: "lagos", label: "Lagos", continent: "Africa", lat: 6.5, lon: 3.4 },
  { id: "nairobi", label: "Nairobi", continent: "Africa", lat: -1.3, lon: 36.8 },
  { id: "capetown", label: "Cape Town", continent: "Africa", lat: -33.9, lon: 18.4 },
  // Europe
  { id: "london", label: "London", continent: "Europe", lat: 51.5, lon: -0.1 },
  { id: "paris", label: "Paris", continent: "Europe", lat: 48.9, lon: 2.3 },
  { id: "berlin", label: "Berlin", continent: "Europe", lat: 52.5, lon: 13.4 },
  { id: "madrid", label: "Madrid", continent: "Europe", lat: 40.4, lon: -3.7 },
  { id: "moscow", label: "Moscow", continent: "Europe", lat: 55.8, lon: 37.6 },
  // North America
  { id: "newyork", label: "New York", continent: "North America", lat: 40.7, lon: -74.0 },
  { id: "toronto", label: "Toronto", continent: "North America", lat: 43.7, lon: -79.4 },
  {
    id: "sanfrancisco",
    label: "San Francisco",
    continent: "North America",
    lat: 37.8,
    lon: -122.4,
  },
  {
    id: "mexicocity",
    label: "Mexico City",
    continent: "North America",
    lat: 19.4,
    lon: -99.1,
  },
  // South America
  { id: "saopaulo", label: "Sao Paulo", continent: "South America", lat: -23.5, lon: -46.6 },
  {
    id: "buenosaires",
    label: "Buenos Aires",
    continent: "South America",
    lat: -34.6,
    lon: -58.4,
  },
  { id: "lima", label: "Lima", continent: "South America", lat: -12.0, lon: -77.0 },
];

export function buildAttackArcPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const distance = Math.hypot(dx, dy) || 1;
  const curvature = Math.min(110, distance * 0.3);
  const nx = -dy / distance;
  const ny = dx / distance;
  const cx = midX + nx * curvature;
  const cy = midY + ny * curvature - distance * 0.08;
  return `M ${from.x.toFixed(2)} ${from.y.toFixed(2)} Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${to.x.toFixed(2)} ${to.y.toFixed(2)}`;
}

export function pickRandomAttackPair(hubs: AttackHub[] = attackMapHubs) {
  const fromIndex = Math.floor(Math.random() * hubs.length);
  let toIndex = Math.floor(Math.random() * hubs.length);
  while (toIndex === fromIndex) {
    toIndex = Math.floor(Math.random() * hubs.length);
  }
  return { from: hubs[fromIndex], to: hubs[toIndex] };
}

export function pickAttackDuration() {
  const slow = Math.random() > 0.5;
  return slow ? 3.8 + Math.random() * 1.7 : 1.0 + Math.random() * 0.8;
}

export function pickSpawnDelay() {
  const slow = Math.random() > 0.5;
  return slow ? 2500 + Math.random() * 2000 : 500 + Math.random() * 600;
}
