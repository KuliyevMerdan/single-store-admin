import axios from "axios";
import { backendUrl } from "../plugins/axios";
import { logout } from "../functions/logout";
import WebApp from "@twa-dev/sdk";

export async function loginUser() {
  const tempInitData =
    // "auth_date=1742795762&hash=72e3e216992332c376090fbbc776337536a504164447ce269dbcafbe7a48f521&query_id=c7f3b50e-e60b-4215-afae-966e90ec7126&user=%7B%22added_to_attach_menu%22%3A%22false%22%2C%22allows_write_to_pm%22%3A%22false%22%2C%22first_name%22%3A%22Uzuk%22%2C%22id%22%3A%221271995521%22%2C%22is_bot%22%3A%22false%22%2C%22phone%22%3A%2299365958719%22%2C%22username%22%3A%22uzuksaparova%22%7D";
    WebApp.initData;
  const response = await axios.post(
    `${backendUrl}/login`,
    {},
    {
      headers: {
        Authorization: tempInitData,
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
