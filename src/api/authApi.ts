import axios from "axios";
import WebApp from "@twa-dev/sdk";
import { backendUrl } from "../plugins/axios";
import { logout } from "../functions/logout";

export async function loginUser() {
  const response = await axios.post(
    `${backendUrl}/user/login`,
    {},
    {
      headers: {
        Authorization: WebApp.initData,
      },
    }
  );
  if (!response.status?.toString()?.startsWith("2")) {
    if (response?.status === 401) {
      logout();
    }
    return "error";
  } else if (response.status?.toString()?.startsWith("2")) {
    return response?.data;
  }
}
