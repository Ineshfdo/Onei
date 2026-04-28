import axios from "axios";

// Create a reusbale API URL for the default backend requests.
const api = axios.create({
  baseURL: "http://localhost:5000"
})

// Create a Interceptor when user ratelimited throw 429 bad request error and redirect to /too-many-requests page
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 429) {
      window.location.href = '/too-many-requests';
    }
    return Promise.reject(error);
  }
);

export default api;
