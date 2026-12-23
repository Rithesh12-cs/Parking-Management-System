import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.DEV
    ? "/api"
    : import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const detail = error.response?.data?.detail;
    const messages = {
      400: "The request was invalid. Check the submitted values.",
      404: "The API endpoint or requested record was not found. Check the backend route and ID.",
      409: "This operation conflicts with the current data. Refresh and try again.",
      422: "The backend rejected the request data. Check the API schema and field values.",
      500: "The backend encountered an error. Check the FastAPI server logs.",
    };

    const statusMessage = messages[status];
    error.userMessage =
      typeof detail === "string" && detail
        ? statusMessage
          ? `${statusMessage} ${detail}`
          : detail
        : statusMessage ||
          (error.request
            ? "Could not reach the FastAPI server. Check that it is running and the API URL is correct."
            : error.message);
    return Promise.reject(error);
  },
);
