import axios, {
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from 'axios';
import { toast } from 'react-toastify';

/**
 * Custom error structure from the backend
 */
interface ApiErrorResponse {
  status: string;
  message: string;
  stack?: string;
  errors?: Array<{ path: string; message: string }>;
}

/**
 * Create a specialized Axios instance for the application
 */
const axiosInstance: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for cookies if the backend uses them
});

/**
 * Request Interceptor: Attach Auth Token
 * Automatically adds the Bearer token to every outgoing request if available in localStorage.
 */
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    // Access localStorage safely in Next.js (client-side only)
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor: Global Error Handling
 * Handles common HTTP status codes and shows toast notifications for errors.
 */
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    // Return only the data property for convenience if needed, 
    // but here we return the full response to keep it standard.
    return response;
  },
  (error: AxiosError<ApiErrorResponse>) => {
    let message = error.response?.data?.message || error.message || 'An unexpected error occurred';
    
    if (error.response?.data?.errors && Array.isArray(error.response.data.errors) && error.response.data.errors.length > 0) {
      message = error.response.data.errors.map(err => err.message).join(', ');
    }

    // Handle MongoDB duplicate key errors
    if (message.includes('E11000 duplicate key error')) {
      if (message.includes('phone')) {
        message = 'This phone number is already registered.';
      } else if (message.includes('email')) {
        message = 'This email address is already registered.';
      } else {
        message = 'This record already exists.';
      }
    }

    // Global error handling based on status codes
    if (error.response) {
      const { status } = error.response;

      switch (status) {
        case 401:
          // Unauthorized: Clear session and redirect to login
          if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // Avoid infinite loops if already on login page
            if (!window.location.pathname.includes('/login')) {
              toast.error('Session expired. Please log in again.', { toastId: 'session-expired' });
              window.location.href = '/login';
            } else {
              toast.error(message, { toastId: message });
            }
          }
          break;

        case 403:
          toast.error(message || 'Permission denied: You do not have access to this resource.', { toastId: message });
          break;

        case 404:
          toast.error(message || 'Requested resource not found.', { toastId: message });
          break;

        case 422:
          toast.error(message || 'Validation Error: Please check your input.', { toastId: message });
          break;

        case 500:
          // If message is still a raw error or not helpful and we haven't mapped it to a friendly message:
          // (But since we mapped E11000, it will use that friendly message here)
          toast.error(message || 'Server Error: Something went wrong on our end.', { toastId: message });
          break;

        default:
          toast.error(message, { toastId: message });
      }
    } else if (error.request) {
      // Request was made but no response received
      toast.error('Network Error: No response from server. Please check your connection.', { toastId: 'network-error' });
    } else {
      // Something happened in setting up the request
      toast.error(message, { toastId: message });
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
