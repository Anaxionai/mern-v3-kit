// The one place the web app keeps a server address (task 18). The app talks
// only to the WebSocket server, never to the API. Set VITE_WS_URL in web/.env
// to use another address.
export const WS_URL = import.meta.env.VITE_WS_URL ?? 'ws://localhost:3001'
