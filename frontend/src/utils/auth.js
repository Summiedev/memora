/**
 * auth.js — Central auth token management
 *
 * Rules:
 * - NEVER remove the token on a network error (offline, tab-switch, server blip)
 * - ONLY remove the token on an explicit 401 from the server that confirms the
 *   token is invalid/expired — not on connection errors (status === 0 / no response)
 * - Use a shared axios instance with httpOnly cookies (JWT auth via cookies)
 * - CSRF is handled by double-submit cookie pattern
 */

import axios from "axios";

export const BASE_URL = import.meta.env.VITE_API_BASE_URL;
if (!BASE_URL) {
  throw new Error('VITE_API_BASE_URL must be defined in your environment.');
}
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || BASE_URL.replace(/\/api\/?$/, "");

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

const refreshClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

const csrfClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

let csrfToken = null;
let csrfTokenFetchedAt = 0;
let csrfTokenPromise = null;

const ensureCsrfToken = async () => {
  const tokenIsFresh = Date.now() - csrfTokenFetchedAt < 50 * 60 * 1000;
  if (csrfToken && tokenIsFresh) return csrfToken;

  if (!csrfTokenPromise) {
    csrfTokenPromise = csrfClient.get('/csrf-token')
      .then(({ data }) => {
        if (!data?.csrfToken) throw new Error('The server did not provide a CSRF token.');
        csrfToken = data.csrfToken;
        csrfTokenFetchedAt = Date.now();
        return csrfToken;
      })
      .finally(() => {
        csrfTokenPromise = null;
      });
  }

  return csrfTokenPromise;
};

let isRefreshing = false;
let refreshSubscribers = [];

const onRefreshed = () => {
  refreshSubscribers.forEach((cb) => cb());
  refreshSubscribers = [];
};

const subscribeRefresh = (cb) => {
  refreshSubscribers.push(cb);
};

const refreshSession = async () => {
  try {
    const token = await ensureCsrfToken();
    await refreshClient.post("/auth/refresh", {}, {
      headers: { 'X-CSRF-Token': token }
    });
    return true;
  } catch (err) {
    return false;
  }
};

api.interceptors.request.use(async (config) => {
  config.withCredentials = true;

  const method = config.method?.toLowerCase();
  if (['post', 'patch', 'put', 'delete'].includes(method)) {
    config.headers['X-CSRF-Token'] = await ensureCsrfToken();
  }

  if (import.meta.env.DEV) {
    console.log('[Request]', config.method?.toUpperCase(), config.url);
  }

  return config;
}, (err) => {
  return Promise.reject(err);
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const errorData = error.response?.data;

    if (import.meta.env.DEV) {
      console.error('[Response Error]', {
        status,
        message: errorData?.error || errorData?.message || error.message,
        url: originalRequest?.url
      });
    }

    if (
      status === 403 &&
      errorData?.error === 'Invalid CSRF token' &&
      originalRequest &&
      !originalRequest._csrfRetry
    ) {
      originalRequest._csrfRetry = true;
      csrfToken = null;
      csrfTokenFetchedAt = 0;
      originalRequest.headers['X-CSRF-Token'] = await ensureCsrfToken();
      return api(originalRequest);
    }

    if (
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/login") &&
      !originalRequest.url?.includes("/auth/register") &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      originalRequest._retry = true;

      if (!isRefreshing) {
        isRefreshing = true;
        const refreshed = await refreshSession();
        isRefreshing = false;
        onRefreshed();

        if (!refreshed) {
          window.location.href = "/login";
          return Promise.reject(error);
        }
      }

      return new Promise((resolve, reject) => {
        subscribeRefresh(async () => {
          try {
            const response = await api(originalRequest);
            resolve(response);
          } catch (err) {
            reject(err);
          }
        });
      });
    }

    return Promise.reject(error);
  }
);

export default api;

export const authH = () => ({});
