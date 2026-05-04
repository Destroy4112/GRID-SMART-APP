import { usarStorageString } from '@/utilities/localstorage/localstorage.utility';
import { isTokenExpired } from '@/utilities/token/token.utility';
import { http } from './axios.config';

let installed = false;

export default function installAxiosInterceptor({ onTokenExpired }) {
    if (installed) return;
    installed = true;

    http.interceptors.request.use(
        async (config) => {
            const token = await usarStorageString('@grid_token');

            if (!token || isTokenExpired(token)) {
                onTokenExpired && onTokenExpired({ reason: 'expired_in_request' });
                return Promise.reject({ code: 'TOKEN_EXPIRED', message: 'Token expirado' });
            }

            config.headers = { ...(config.headers || {}), Authorization: `Bearer ${token}` };
            return config;
        },
        (error) => Promise.reject(error)
    );

    http.interceptors.response.use(
        (res) => res,
        async (error) => {
            const status = error?.response?.status;
            if (status === 401 || status === 403) {
                onTokenExpired && onTokenExpired({ reason: 'server_unauthorized' });
            }
            return Promise.reject(error);
        }
    );
}