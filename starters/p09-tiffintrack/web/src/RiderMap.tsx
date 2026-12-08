// The live map of every rider (task 18). Leaflet 1.9.4 and its types are in package.json.
// You will need: L from 'leaflet', the stylesheet 'leaflet/dist/leaflet.css',
// useEffect, useRef and useState from 'react', WS_URL from './config.ts', and
// connectLive from '../../ws/src/client.ts'.
import type { ReactNode } from 'react'

/**
 * A <section aria-label="Live map"> (the UI contract) with a status line
 * ("Live" or "Reconnecting in N s", and the number of riders) and a div with a
 * fixed height, such as 80vh, for the map.
 *
 * In one effect: L.map on that div, centred on Pune (18.5204, 73.8567) at
 * zoom 13; L.tileLayer with OpenStreetMap's address from the Leaflet quick
 * start, maxZoom 19 and the attribution "© OpenStreetMap contributors", with
 * your own comment on the tile usage policy above it; connectLive to
 * `${WS_URL}/ws/riders`; one L.circleMarker per rider id, moved with setLatLng;
 * every 10 seconds, console.log(`markers on map: ${n}`).
 * The clean-up stops the socket and calls map.remove() (Strict Mode runs the effect twice).
 *
 * TODO(task 18): write it.
 */
export function RiderMap(): ReactNode {
  throw new Error('TODO(task 18): draw the riders on a Leaflet map')
}
