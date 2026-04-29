import axios from "axios";
import { getToken } from "../services/authService";

const instance = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
});

// Add a request interceptor
instance.interceptors.request.use(function (config) {
    const token = getToken();
    if (token) {
        config.headers = {
            ...config.headers,
            Authorization: `Bearer ${token}`,
        };
    }
    return config;
}, function (error) {
    debugger
    return Promise.reject(error);
}, {
    synchronous: true,
    runWhen: () => true // Fixed incomplete function
});


instance.interceptors.response.use(function onFulfilled(response) {
    if (response.data && response.data.data) return response.data;
    return response;
}, function onRejected(error) {
    return Promise.reject(error);
});

export default instance;