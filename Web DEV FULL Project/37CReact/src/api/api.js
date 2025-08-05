import axios from "axios";
import { data } from "react-router";

const ApiFormData = axios.create({
    baseURL: 'http://localhost:5005',
    withCredentials: true,
    headers: {
        'Content-Type': 'multipart/form-data',
    },
});

const Api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const CreateUserApi = (data) => 
    ApiFormData.post('/api/test/createUsers', data);