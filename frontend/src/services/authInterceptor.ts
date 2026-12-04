
import axios, { type InternalAxiosRequestConfig } from "axios";
import { getToken, setToken, removeToken } from "./tokenService";
import { refreshToken } from "./authService";

type RetryConfig = InternalAxiosRequestConfig & {
    _retry?: boolean;
};

let refreshPromise: Promise<string> | null = null;

export const setupAuthInterceptor = () => {

    axios.interceptors.response.use(
        (response) => response,

        async (error) => {
            const originalRequest = error.config as RetryConfig | undefined;

            if (
                error.response?.status === 401 &&
                originalRequest &&
                !originalRequest._retry
            ) {
                originalRequest._retry = true;

                try {
                    if (!refreshPromise) {
                        refreshPromise = refreshToken()
                            .then((data) => {
                                setToken(data.token);
                                return data.token;
                            })
                            .finally(() => {
                                refreshPromise = null;
                            });
                    }

                    const newToken = await refreshPromise;

                    originalRequest.headers.Authorization =
                        `Bearer ${newToken}`;

                    return axios(originalRequest);

                } catch (refreshError) {
                    removeToken();
                    return Promise.reject(refreshError);
                }
            }

            return Promise.reject(error);
        }
    );
};
