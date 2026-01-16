import axios from "axios";

const api = axios.create({
  baseURL: "https://69664b21f6de16bde44ce022.mockapi.io",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
