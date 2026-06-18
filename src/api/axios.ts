// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5247/api",
// });

// export default API;
import axios from "axios";
import { API_URL } from "../config/api";

const API = axios.create({
  baseURL: `${API_URL}/api`,
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default API;

// import axios from 'axios';

// const API_URL = 'http://localhost:5000/api'; // Your backend API URL

// export const registerUser = async (userData) => {
//     const response = await axios.post(`${API_URL}/auth/register`, userData);
//     return response.data;
// };
// export const loginUser = async (credentials) => {
//     const response = await axios.post(`${API_URL}/auth/login`, credentials);
//     return response.data; // This should return the JWT token
// };

// export const getActiveAstrologers = async () => {
//     const response = await axios.get(`${API_URL}/astrologers`);
//     return response.data;
// };