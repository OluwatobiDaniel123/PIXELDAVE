export const BASE_URL = import.meta.env.BASE_URL;
export const SOCKET_URL = import.meta.env.SOCKET_URL;

if (!import.meta.env.BASE_URL) {
    throw new Error("VITE_BASE_URL is not defined");
}
