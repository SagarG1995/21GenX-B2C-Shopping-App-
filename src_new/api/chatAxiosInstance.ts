import axios from 'axios';
import env from './env';
import { getAccessToken } from '.';
import { Platform } from 'react-native';


const chatAxiosInstance = axios.create({
    baseURL: env.soket,
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
        Expires: '0',
        'X-Platform': Platform.OS,
    },
});

chatAxiosInstance.interceptors.request.use(async cfig => {

    chatAxiosInstance.defaults.headers.common['Cache-Control'] = 'no-cache';

    const token = getAccessToken();
    if (token) {
        cfig.headers.Authorization = `Bearer ${token}`;
    }
    // console.log(cfig);

    return cfig;
});

chatAxiosInstance.interceptors.response.use(
    res => res,
    err => {
        return Promise.reject(err);
    },
);

export default chatAxiosInstance;