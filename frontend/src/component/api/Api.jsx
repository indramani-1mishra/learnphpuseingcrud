import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/authusingphpandreact/backend",
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;
