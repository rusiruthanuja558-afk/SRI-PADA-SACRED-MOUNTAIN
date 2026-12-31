/**
 * Pure geographic coordinates, distance calculations, and external URL validation for Sri Pada.
 * Kept strictly DOM-free so unit tests run directly via `node:test`.
 */

export interface GeoCoordinate {
  lat: number;
  lng: number;
  elevationMeters: number;
}

export interface LandmarkGeoSpec {
  id:
    | 'summit'
    | 'nallathanniya'
    | 'hatton'
    | 'palabaddala'
    | 'ratnapura'
    | 'erathna'
    | 'murraywatte';
  geo: GeoCoordinate;
  routeGroup: 'hatton' | 'ratnapura' | 'kuruwita' | 'murraywatte' | 'summit';
}

export const SRI_PADA_SUMMIT_GEO: GeoCoordinate = {
  lat: 6.8096,
  lng: 80.4994,
  elevationMeters: 2243,
};

export const SRI_PADA_LANDMARKS: LandmarkGeoSpec[] = [
  {
    id: 'summit',
    geo: SRI_PADA_SUMMIT_GEO,
    routeGroup: 'summit',
  },
  {
    id: 'nallathanniya',
    geo: { lat: 6.8294, lng: 80.5242, elevationMeters: 1210 },
    routeGroup: 'hatton',
  },
  {
    id: 'hatton',
    geo: { lat: 6.8916, lng: 80.5955, elevationMeters: 1271 },
    routeGroup: 'hatton',
  },
  {
    id: 'palabaddala',
    geo: { lat: 6.7875, lng: 80.4536, elevationMeters: 420 },
    routeGroup: 'ratnapura',
  },
  {
    id: 'ratnapura',
    geo: { lat: 6.6828, lng: 80.3992, elevationMeters: 34 },
    routeGroup: 'ratnapura',
  },
  {
    id: 'erathna',
    geo: { lat: 6.8142, lng: 80.3711, elevationMeters: 185 },
    routeGroup: 'kuruwita',
  },
  {
    id: 'murraywatte',
    geo: { lat: 6.842, lng: 80.502, elevationMeters: 1340 },
    routeGroup: 'murraywatte',
  },
];

/**
 * Computes approximate Haversine surface distance in kilometers between two geo coordinates.
 */
export function haversineKm(a: GeoCoordinate, b: GeoCoordinate): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

/**
 * Validates that external game / studio URLs use HTTPS and match expected hosts.
 */
export function isTrustedExternalUrl(url: string, allowedHosts: string[]): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && allowedHosts.includes(parsed.hostname);
  } catch {
    return false;
  }
}

export const SRI_PADA_GAME_URL = 'https://sripada1600.online/';
export const RIXORA_STUDIO_URL = 'https://rixorastudio.rixorastudio.workers.dev/';
