import axios from "axios";
import Cookies from "universal-cookie";

const cookies = new Cookies();

const http = axios.create({
  baseURL: process.env.API_URL,
});

const axiosAuth = axios.create({
  baseURL: process.env.API_URL,
  headers: { Authorization: `Bearer ${cookies.get("token")}` },
});

export { http, axiosAuth };
