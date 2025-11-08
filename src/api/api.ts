import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "http://192.168.0.100:8080"; // change this to your backend IP

const api = axios.create({
    baseURL: BASE_URL + "/v1",
});

api.interceptors.request.use(async (config) => {
    const token = await AsyncStorage.getItem("jwt");
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
