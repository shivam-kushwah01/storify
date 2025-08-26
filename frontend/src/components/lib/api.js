import axios from 'axios';

// Create an Axios instance with a base URL from the environment variables.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});


// --- Request Interceptor ---
// This runs before any request is sent.
api.interceptors.request.use(
  (config) => {
    // Get the access token from local storage.
    const token = localStorage.getItem('accessToken');
    if (token) {
      // If the token exists, add it to the Authorization header.
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    // Handle request errors.
    return Promise.reject(error);
  }
);

// --- Response Interceptor ---
// This runs after a response is received.
api.interceptors.response.use(
  (response) => {
    // If the response is successful, just return it.
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Check if the error is a 401 (Unauthorized) and we haven't already tried to refresh the token.
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Mark that we've tried to refresh.

      try {
        // Get the refresh token from local storage.
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) {
            // If there's no refresh token, the user needs to log in again.
            // You might want to redirect to the login page here.
            console.error("No refresh token available.");
            // For example: window.location.href = '/login';
            return Promise.reject(error);
        }

        // Make a request to the refresh token endpoint.
        const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/auth/refresh`, { refreshToken }, { withCredentials: true });

        // Update the tokens in local storage.
        localStorage.setItem('accessToken', data.accessToken);
        
        // It's good practice to get a new refresh token as well if the backend sends one.
        if(data.refreshToken) {
            localStorage.setItem('refreshToken', data.refreshToken);
        }

        // Update the Authorization header for the original request.
        api.defaults.headers.common['Authorization'] = `Bearer ${data.accessToken}`;
        originalRequest.headers['Authorization'] = `Bearer ${data.accessToken}`;

        // Retry the original request with the new token.
        return api(originalRequest);
      } catch (refreshError) {
        // If refreshing the token fails, log the user out.
        console.error("Token refresh failed:", refreshError);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        // Redirect to login page.
        // For example: window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    // For any other errors, just reject the promise.
    return Promise.reject(error);
  }
);

export default api;

