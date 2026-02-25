import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000",
    withCredentials: true,
});

// Avoid any global Authorization headers
api.defaults.headers.common = {};

export default api;
