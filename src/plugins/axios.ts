import axios from "axios";
import { useUserStore } from "../store/userStore";
import WebApp from "@twa-dev/sdk";
import createAuthRefreshInterceptor from "axios-auth-refresh";
import { logout } from "../functions/logout";

const initialtoken =
  JSON.parse(localStorage.getItem("userStore") || "{}")?.state?.userCredentials
    ?.data?.accessToken ?? WebApp?.initData;

export const backendUrl = `${import.meta.env.VITE_BACKEND_PROTOCOL}://${
  import.meta.env.VITE_BACKEND_HOSTNAME
}:${import.meta.env.VITE_BACKEND_PORT}`;

const api = axios.create({
  baseURL: `${backendUrl}`,
  headers: {
    Authorization: `Bearer ${initialtoken}`,
    // "ngrok-skip-browser-warning": "69420",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = useUserStore?.getState()?.userCredentials?.data?.accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

createAuthRefreshInterceptor(
  api,
  async () => {
    console.log("401 error detected, logging out...");
    logout(); // Log out function
    return Promise.reject(); // Ensure no retry is attempted
  },
  {
    statusCodes: [401],
  }
);

export default api;
