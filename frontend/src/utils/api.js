import axios from "axios";

const BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const http = axios.create({ baseURL: BASE, timeout: 60000 });

http.interceptors.response.use(
  (r) => r.data,
  (e) => Promise.reject(new Error(e.response?.data?.error || e.message || "Request failed"))
);

export const aiAPI = {
  process:  (text)                       => http.post("/ai/process", { text }),
  define:   (word)                       => http.post("/ai/define", { word }),
  quiz:     (summary, keywords, subject) => http.post("/ai/quiz", { summary, keywords, subject }),
};

export const vocabAPI = {
  getAll: (sid)        => http.get(`/vocabulary/${sid}`),
  save:   (data)       => http.post("/vocabulary", data),
  remove: (sid, word)  => http.delete(`/vocabulary/${sid}/${word}`),
};

export const histAPI = {
  getAll: (sid)        => http.get(`/history/${sid}`),
  save:   (data)       => http.post("/history", data),
  quiz:   (id, s, t)   => http.patch(`/history/${id}/quiz`, { score: s, total: t }),
  remove: (sid, id)    => http.delete(`/history/${sid}/${id}`),
};

export const exportPDF = async (body) => {
  const res = await axios.post(`${BASE}/export/pdf`, body, { responseType: "blob" });
  const url = URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `neurolearn-${Date.now()}.pdf`;
  a.click();
  URL.revokeObjectURL(url);
};
