import { io } from "socket.io-client";

// Phase 2: Dynamic Backend Discovery
// Prioritize Environment Variable > Local Network IP > Localhost
const getBackendUrl = () => {
  if (process.env.NEXT_PUBLIC_BACKEND_URL) return process.env.NEXT_PUBLIC_BACKEND_URL;
  
  if (typeof window !== "undefined") {
    // If we are on a LAN IP, the backend is likely there too
    const hostname = window.location.hostname;
    return `http://${hostname}:4000`;
  }
  
  return "http://localhost:4000";
};

export const BACKEND_URL = getBackendUrl();

console.log(`[SOCKET] Connecting to ${BACKEND_URL}`);

export const socket = io(BACKEND_URL, {
  transports: ["websocket"],
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  timeout: 10000,
  autoConnect: true,
});
