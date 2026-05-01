import { io } from "socket.io-client";

// Get backend URL from env or use default localhost
const URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const socket = io(URL, {
  autoConnect: false,
});
