import axios from "axios";

const token = "e8cdifth78kd09yesi0";

export const api = axios.create({
  baseURL: "http://localhost:8000",
});

api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => {
    console.log(response);
    return response;
  },
  (error) => {
    console.error("API ERROR: ", error.message);
    return Promise.reject(error);
  },
);
