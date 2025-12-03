import axios from "axios";

const BASE_API_URL = "http://localhost:7284/api";

export const callPostAPI = async (apiPath: string, bodyData: object = {}) => {
  const res = await axios.post(
    `${BASE_API_URL}${apiPath}`,
    bodyData,
    {
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  return res;
};
