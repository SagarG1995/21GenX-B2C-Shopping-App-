import axios from 'axios';
import { Platform } from 'react-native';
import env from './env';
import { store } from '../redux/store';
import { showToast } from '../shared/utils/toastConfig';
import { logout } from '../features/auth/helper/logout';
import { getOrCreateUUID } from '../shared/utils/uuid';

// ─── Token Helper ─────────────────────────────────────────────────────────────

export const getAccessToken = (): string | null =>
    store.getState()?.auth?.authData?.access_token ?? null;

// ─── Axios Instance ───────────────────────────────────────────────────────────

const api = axios.create({
    baseURL: env.baseUrl,
    timeout: 30000,
    headers: {
        Accept: 'application/json',
        'X-Platform': Platform.OS,
    },
});

// ─── Request Interceptor ──────────────────────────────────────────────────────

api.interceptors.request.use(
    async config => {
        const token = getAccessToken();
        const guestUUID = await getOrCreateUUID()
        // console.log('guestUUID ', guestUUID);

        // console.log(token);

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        } else if (!token && guestUUID) {
            config.headers['X-Guest-Id'] = guestUUID;
        }
        if (config.data instanceof FormData) {
            config.headers['Content-Type'] = 'multipart/form-data';
        } else {
            config.headers['Content-Type'] = 'application/json';
        }
        // console.log(config);

        return config;
    },
    error => Promise.reject(error),
);

// ─── Response Interceptor ─────────────────────────────────────────────────────

api.interceptors.response.use(
    response => {
        // console.log('interceptors => ', response);

        return response
    },
    error => {
        // console.log(error?.response);

        if (error.response?.status === 401) {
            showToast('error', 'Session expired. Please login again.');
            logout()
            // navigate('logout');
        }
        return Promise.reject(error);
    },
);

export default api;