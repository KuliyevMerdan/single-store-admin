import axios from "axios";
import { backendUrl } from "../plugins/axios";
import { logout } from "../functions/logout";
import WebApp from "mk-start-sdk";

export async function loginUser() {
  const tempInitData =
    // "auth_date=1743500913&hash=7df32a88c01a827840f76251ab25cc68891743aafebcc6e9fbd500c3fc029b3a&query_id=617b04fe-7464-45ae-add1-590fc84edbf6&user=%7B%22added_to_attach_menu%22%3A%22false%22%2C%22allows_write_to_pm%22%3A%22false%22%2C%22first_name%22%3A%22Uzuk%22%2C%22id%22%3A%221271995521%22%2C%22is_bot%22%3A%22false%22%2C%22phone%22%3A%2299365958719%22%2C%22username%22%3A%22uzuksaparova%22%7D";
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
