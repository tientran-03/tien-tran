import axios from "axios";

const BASE_API_URL = "https://localhost:7284/api";

export const callGetAPI = async (apiPath: string, params: object = {}) => {
  const res = await axios.get(`${BASE_API_URL}${apiPath}`, {
    params,
    withCredentials: true, 
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res;
};
