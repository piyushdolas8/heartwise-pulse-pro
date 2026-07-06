// Axios-based API service layer. Point BASE_URL at your FastAPI backend.
import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
  timeout: 15000,
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    // eslint-disable-next-line no-console
    console.error("[api]", err?.response?.status, err?.message);
    return Promise.reject(err);
  },
);

export const ecgApi = {
  upload: (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    return api.post("/ecg/upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
  },
  analyze: (id: string) => api.post(`/ecg/${id}/analyze`),
  get: (id: string) => api.get(`/ecg/${id}`),
  list: () => api.get("/ecg"),
  arrhythmia: (id: string) => api.get(`/ecg/${id}/arrhythmia`),
  report: (id: string) => api.get(`/ecg/${id}/report`, { responseType: "blob" }),
};
