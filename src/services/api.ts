import axios from "axios";
import { getAccessToken } from "./authTokens";

// const api = axios.create({
//     baseURL: "https://localhost:7048/api/"
// });

// host on internet
const api = axios.create({   
    baseURL: `http://${window.location.hostname}:80/api` 
});


// adds the access token to the request headers if it exists
api.interceptors.request.use((config) => {
    const token = getAccessToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;